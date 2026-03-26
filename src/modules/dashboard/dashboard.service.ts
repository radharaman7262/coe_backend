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
import {
  UserMaster,
  UserSpecializationMapping,
} from '../users/entities/user.entity';
import { Repository } from 'typeorm';
import { CenterMaster } from '../center/entities/center.entity';
import { Student } from '../students/entities/student.entity';
import {
  SlotBookingMaster,
  TransferMapping,
} from '../slots/entities/slot.entity';
import { Goals } from '../clinical-psychologist/entities/goals.entity';
import { EducatorMaster } from '../special-educator/entities/educator.entity';
import { SpecializationMaster } from '../roles/entities/role.entity';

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
    @InjectRepository(SpecializationMaster)
    private readonly specializationMasterRepo: Repository<SpecializationMaster>,
    @InjectRepository(TransferMapping)
    private readonly transferMappingRepository: Repository<TransferMapping>,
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
            .where('sb.status = :status', { status: 1 })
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
      //   const result = await this.centerMasterRepo
      //     .createQueryBuilder('cm')
      //     .leftJoin(UserMaster, 'um', 'um.id=cm.userId OR um.createdBy=cm.userId')
      //     .leftJoin(Student, 'sm', 'sm.createdBy=um.id')
      //     .leftJoin(TransferMapping, 'tm', 'tm.toid=um.id')
      //     .leftJoin(UserMaster, 'tum', 'tum.id=tm.createdBy')
      //     .select([
      //       'cm.id AS centerId',
      //       'cm.name AS centerName',
      //       'COUNT(DISTINCT sm.id) AS studentCount',
      //       `COUNT(DISTINCT CASE
      //     WHEN tum.roleId NOT IN (2,3) THEN tm.studentId
      // END) AS assignStudentCount`,
      //     ])
      //     .groupBy('cm.id')
      //     .addGroupBy('cm.name')
      //     .getRawMany();

      //   return result.map((r) => ({
      //     id: r.centerId,
      //     center: r.centerName,
      //     numberOfStudentScreened: r.studentCount,
      //     numberOfStudentTotalAdded: r.assignStudentCount,
      //   }));

      const result = await this.centerMasterRepo.query(`
      
SELECT 
    cm.id,
    cm.name AS center,
    COUNT(DISTINCT sm.id) AS numberOfStudentTotalAdded,
    COALESCE(t.numberOfStudentScreened, 0) AS numberOfStudentScreened
FROM centermaster cm
LEFT JOIN usermaster um 
    ON um.id = cm.userId
LEFT JOIN studentmaster sm 
    ON sm.createdby = cm.userId

-- 🔽 Join second query here
LEFT JOIN (
    SELECT 
        cm.id AS id,
        COUNT(DISTINCT tm.id) AS numberOfStudentScreened
    FROM centermaster cm
    INNER JOIN usermaster um 
        ON um.id = cm.userId
    INNER JOIN transfermapping tm 
        ON tm.fromId = cm.userId 
        AND tm.tospecializationId = 1 
        AND tm.finalSubmit = 1
    GROUP BY cm.id
) t 
ON t.id = cm.id

GROUP BY cm.id
ORDER BY cm.id DESC;
`);

      return result;
    } catch (err) {
      if (err.status) throw err;
      if (err.response) {
        throw new HttpException(err.response.data.error, err.response.status);
      }
      throw new HttpException(err, HttpStatus.NOT_FOUND);
    }
  }

  async recentActivity() {
    try {
      const today = new Date().toISOString().split('T')[0];

      const yesterday = new Date();
      yesterday.setDate(yesterday.getDate() - 1);

      const yesterdayDate = yesterday.toISOString().split('T')[0];

      // ================= TODAY NEW USER ADDED DATA =================
      const todayUserData = await this.userMasterRepo
        .createQueryBuilder('um')
        .innerJoin(EducatorMaster, 'em', 'um.id=em.userid')
        .innerJoin(
          CenterMaster,
          'cm',
          // 'cm.userId=um.id OR cm.userId=um.createdBy',
          'cm.userId=um.id',
        )
        .select([
          'um.id as id',
          'em.name as name',
          'cm.name as center',
          // 'um.createdAt as time',
          "TIME_FORMAT(um.createdAt, '%h:%i %p') as time",
        ])
        .where('DATE(um.createdAt) = :today', { today })
        .orderBy('um.id', 'DESC')
        .limit(1)
        .getRawOne();

      // ================= YESTERDAY NEW USER ADDED DATA =================
      const yesterdayUserData = await this.userMasterRepo
        .createQueryBuilder('um')
        .innerJoin(EducatorMaster, 'em', 'um.id = em.userid')
        .innerJoin(
          CenterMaster,
          'cm',
          // 'cm.userId=um.id OR cm.userId=um.createdBy',
          'cm.userId=um.id',
        )
        .select([
          'um.id as id',
          'em.name as name',
          'cm.name as center',
          // 'um.createdAt as time',
          "TIME_FORMAT(um.createdAt, '%h:%i %p') as time",
        ])
        .where('DATE(um.createdAt) = :yesterdayDate', { yesterdayDate })
        .orderBy('um.id', 'DESC')
        .limit(1)
        .getRawOne();

      // ================= TODAY STUDENT CASE ASSIGN DATA =================
      const todayStudentCaseAssignData = await this.transferMappingRepository
        .createQueryBuilder('tm')
        .innerJoin(EducatorMaster, 'em', 'tm.toId=em.userid')
        .innerJoin(Student, 'sm', 'tm.studentId=sm.id')
        .innerJoin(UserMaster, 'um', 'um.id=tm.createdBy')
        .innerJoin(
          CenterMaster,
          'cm',
          // 'cm.userId=um.id OR cm.userId=um.createdBy',
          'cm.userId=um.id',
        )
        .select([
          'tm.studentId as studentId',
          'sm.name as studentName',
          'um.id as id',
          'em.name as user',
          'cm.name as center',
          // 'tm.createdAt as time',
          "TIME_FORMAT(tm.createdAt, '%h:%i %p') as time",
        ])
        .where('DATE(tm.createdAt) = :today', { today })
        .orderBy('tm.id', 'DESC')
        .limit(1)
        .getRawOne();

      // ================= YESTERDAY STUDENT CASE ASSIGN DATA =================
      const yesterdayStudentCaseAssignData =
        await this.transferMappingRepository
          .createQueryBuilder('tm')
          .innerJoin(EducatorMaster, 'em', 'tm.toId=em.userid')
          .innerJoin(Student, 'sm', 'tm.studentId=sm.id')
          .innerJoin(UserMaster, 'um', 'tm.createdBy=um.id')
          .innerJoin(
            CenterMaster,
            'cm',
            // 'cm.userId=um.id OR cm.userId=um.createdBy',
            'cm.userId=um.id',
          )
          .select([
            'tm.studentId as studentId',
            'sm.name as studentName',
            'um.id as id',
            'em.name as user',
            'cm.name as center',
            // 'tm.createdAt as time',
            "TIME_FORMAT(tm.createdAt, '%h:%i %p') as time",
          ])
          .where('DATE(tm.createdAt) = :yesterdayDate', { yesterdayDate })
          .orderBy('tm.id', 'DESC')
          .limit(1)
          .getRawOne();

      // ================= SPECIALIZATION DATA =================
      const specializationData = await this.specializationMasterRepo
        .createQueryBuilder('sm')
        .innerJoin(
          UserSpecializationMapping,
          'usm',
          'sm.id=usm.specializationId',
        )
        .select(['sm.name as name', 'sm.id as id', 'usm.userId as userId'])
        .getRawMany();

      // ================= MAP USER DATA TO SPECIALIZATION =================
      const attachUserSpecialization = (user: any) => {
        if (!user) return [];

        const specialization = specializationData.filter(
          (s) => s.userId === user.id,
        );

        return [
          {
            ...user,
            specialization,
          },
        ];
      };

      // ================= FINAL RESPONSE =================
      return [
        {
          date: today,
          newUser: attachUserSpecialization(todayUserData),
          studentCaseAssigned: attachUserSpecialization(
            todayStudentCaseAssignData,
          ),
        },
        {
          date: yesterdayDate,
          newUser: attachUserSpecialization(yesterdayUserData),
          studentCaseAssigned: attachUserSpecialization(
            yesterdayStudentCaseAssignData,
          ),
        },
      ];
    } catch (err) {
      if (err.status) throw err;
      if (err.response) {
        throw new HttpException(err.response.data.error, err.response.status);
      }
      throw new HttpException(err, HttpStatus.NOT_FOUND);
    }
  }
}
