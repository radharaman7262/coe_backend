import {
  BadRequestException,
  HttpException,
  HttpStatus,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { CreateDashboardDto } from './dto/create-dashboard.dto';
import { UpdateDashboardDto } from './dto/update-dashboard.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { UserMaster } from '../users/entities/user.entity';
import { Repository } from 'typeorm';
import { CenterMaster } from '../center/entities/center.entity';
import { Student } from '../students/entities/student.entity';
import {
  SlotBookingMaster,
  TransferMapping,
} from '../slots/entities/slot.entity';
import { Goals } from '../clinical-psychologist/entities/goals.entity';

@Injectable()
export class DashboardService {
  constructor(
    @InjectRepository(UserMaster)
    private readonly userMasterRepo: Repository<UserMaster>,
    @InjectRepository(CenterMaster)
    private readonly centerMasterRepo: Repository<CenterMaster>,
    @InjectRepository(Student)
    private readonly studentMasterRepo: Repository<Student>,
    @InjectRepository(SlotBookingMaster)
    private readonly slotBookingMasterRepo: Repository<SlotBookingMaster>,
  ) {}
  async updateStatus(id: string, status: number, uid: any) {
    try {
      if (![0, 1].includes(status)) {
        throw new BadRequestException('Invalid status value.');
      }

      const centerAdmin = await this.userMasterRepo.findOneBy({ id });

      if (!centerAdmin) {
        throw new NotFoundException('Center Admin not found.');
      }

      if (centerAdmin.status === status) {
        throw new BadRequestException(
          status === 1
            ? 'Center Admin already enabled.'
            : 'Center Admin already disabled.',
        );
      }

      centerAdmin.status = status;
      centerAdmin.updatedBy = uid;

      await this.userMasterRepo.save(centerAdmin);
      return 'Successfully status updated';
    } catch (error) {
      if (error instanceof HttpException) {
        throw error;
      }
      throw new BadRequestException(error);
    }
  }

  async dashboardStats() {
    try {
      const [totalCenters, totalUsers, totalStudents, sessionResult] =
        await Promise.all([
          this.centerMasterRepo.count({ where: { status: 1 } }),
          this.userMasterRepo.count({ where: { status: 1 } }),
          this.studentMasterRepo.count({ where: { status: 1 } }),
          this.slotBookingMasterRepo
            .createQueryBuilder('sb')
            .select('COUNT(sb.slotId)', 'sessionConducted')
            .getRawOne(),
        ]);

      return {
        center: String(totalCenters),
        users: String(totalUsers),
        activeStudents: String(totalStudents),
        sessionConducted: String(sessionResult.sessionConducted),
      };
    } catch (err) {
      if (err.status) throw err;
      if (err.response) {
        throw new HttpException(err.response.data.error, err.response.status);
      }
      throw new HttpException(err, HttpStatus.BAD_REQUEST);
    }
  }

  async centerUserOverview() {
    try {
      const result = await this.centerMasterRepo
        .createQueryBuilder('cm')
        .leftJoin(UserMaster, 'um', 'um.id=cm.userId OR um.createdBy=cm.userId')
        .leftJoin(Student, 'sm', 'sm.createdBy=um.id')
        .leftJoin(Goals, 'gm', 'gm.studentId=sm.id')
        .select([
          'cm.id AS centerId',
          'cm.name AS centerName',
          'COUNT(DISTINCT um.id) AS staffCount',
          'COUNT(DISTINCT sm.id) AS studentCount',
          `COUNT(DISTINCT CASE 
        WHEN gm.studentId IS NULL THEN sm.id 
     END) AS noGoalSetCount`,
        ])
        .groupBy('cm.id')
        .addGroupBy('cm.name')
        .getRawMany();

      return result.map((r) => ({
        id: r.centerId,
        center: r.centerName,
        staff: r.staffCount,
        activeStudent: r.studentCount,
        pendingCases: r.noGoalSetCount,
      }));
    } catch (err) {
      if (err.status) throw err;
      if (err.response) {
        throw new HttpException(err.response.data.error, err.response.status);
      }
      throw new HttpException(err, HttpStatus.NOT_FOUND);
    }
  }

  async getComplianceTracker() {
    try {
      const result = await this.centerMasterRepo
        .createQueryBuilder('cm')
        .leftJoin(UserMaster, 'um', 'um.id=cm.userId OR um.createdBy=cm.userId')
        .leftJoin(Student, 'sm', 'sm.createdBy=um.id')
        .leftJoin(TransferMapping, 'tm', 'tm.toid=um.id')
        .leftJoin(UserMaster, 'tum', 'tum.id=tm.createdBy')
        .select([
          'cm.id AS centerId',
          'cm.name AS centerName',
          'COUNT(DISTINCT sm.id) AS studentCount',
          `COUNT(DISTINCT CASE 
        WHEN tum.roleId NOT IN (2,3) THEN tm.studentId 
    END) AS assignStudentCount`,
        ])
        .groupBy('cm.id')
        .addGroupBy('cm.name')
        .getRawMany();

      return result.map((r) => ({
        id: r.centerId,
        center: r.centerName,
        numberOfStudentScreened: r.studentCount,
        numberOfStudentTotalAdded: r.assignStudentCount,
      }));
    } catch (err) {
      if (err.status) throw err;
      if (err.response) {
        throw new HttpException(err.response.data.error, err.response.status);
      }
      throw new HttpException(err, HttpStatus.NOT_FOUND);
    }
  }
}
