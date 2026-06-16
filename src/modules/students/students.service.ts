import { HttpException, HttpStatus, Injectable, InternalServerErrorException } from '@nestjs/common';
import { CreateStudentDto } from './dto/create-student.dto';
import { UpdateStudentDto } from './dto/update-student.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Goals } from '../clinical-psychologist/entities/goals.entity';
import { SubGoals } from '../clinical-psychologist/entities/subgoals.entity';
import { LevelMaster } from '../admin/entities/level.entity';
import { DurationMaster } from '../admin/entities/duration.entity';
import {
  UserMaster,
  UserSpecializationMapping,
} from '../users/entities/user.entity';
import { SpecializationMaster } from '../roles/entities/role.entity';
import {
  SlotBookingMaster,
  SlotGoalMapping,
  SlotTimeMaster,
  TransferMapping,
} from '../slots/entities/slot.entity';
import { Student } from './entities/student.entity';
import { EducatorMaster } from '../special-educator/entities/educator.entity';
import axios from 'axios';
import { StudentCaseManagerMapping } from './entities/student-case-manager-mapping.entity';
import { AssignCaseManagerDto } from './dto/assign-case-manager.dto';

@Injectable()
export class StudentsService {
  constructor(
    @InjectRepository(Goals)
    private readonly goalsRepository: Repository<Goals>,

    @InjectRepository(SlotBookingMaster)
    private readonly slotBookingMasterRepository: Repository<SlotBookingMaster>,

    @InjectRepository(Student)
    private readonly studentRepository: Repository<Student>,

    @InjectRepository(TransferMapping)
    private readonly transferMappingRepository: Repository<TransferMapping>,

    @InjectRepository(SlotGoalMapping)
    private readonly slotGoalMappingRepository: Repository<SlotGoalMapping>,
  ) { }

  create(createStudentDto: CreateStudentDto) {
    return 'This action adds a new student';
  }

  findAll() {
    return `This action returns all students`;
  }

  async findOne(id: number) {
    try {
      const student = await this.studentRepository
        .createQueryBuilder('s')
        .select(
          's.id as id, s.name as name, s.grade, s.gender, s.fatherName, s.dob,TIMESTAMPDIFF(YEAR, dob, CURDATE()) AS age, s.fatherPhone',
        )
        .where('s.id = ' + id)
        .getRawOne();

      return student;
    } catch (err) {
      if (err.status) throw err;
      if (err.response) {
        throw new HttpException(err.response.data.error, err.response.status);
      }
      throw new HttpException(err, HttpStatus.BAD_REQUEST);
    }
  }

  update(id: number, updateStudentDto: UpdateStudentDto) {
    return `This action updates a #${id} student`;
  }

  remove(id: number) {
    return `This action removes a #${id} student`;
  }

  async getStudentGoalsById(
    id: number,
    userId: number,
    userSpecializationId: number,
  ) {
    try {
      const query = this.goalsRepository
        .createQueryBuilder('g')
        .innerJoin(SubGoals, 'sg', 'g.id = sg.goalId')
        .innerJoin(LevelMaster, 'lm', 'g.levelId = lm.id')
        .innerJoin(DurationMaster, 'dm', 'g.durationId = dm.id')
        .innerJoin(UserSpecializationMapping, 'usm', 'usm.userId = g.createdBy')
        .innerJoin(SpecializationMaster, 'spm', 'spm.id = usm.specializationId')
        .innerJoin(UserMaster, 'um', 'um.id = g.createdBy')
        .innerJoin(EducatorMaster, 'edu', 'edu.userId = um.id')
        .select(
          'g.title AS goalTitle, g.behaviour,g.accuracy, lm.purpose AS support, dm.name AS duration, sg.title AS subGoal, usm.specializationId, spm.name AS specialization, edu.name AS user',
        )
        .where('g.studentId = ' + id);

      if (userSpecializationId > 1 && userSpecializationId != 8) {
        query.andWhere('g.createdBy = ' + userId);
      }

      const studentGoals = await query.getRawMany();

      return studentGoals;
    } catch (err) {
      if (err.status) throw err;
      if (err.response) {
        throw new HttpException(err.response.data.error, err.response.status);
      }
      throw new HttpException(err, HttpStatus.BAD_REQUEST);
    }
  }

  async getStudentSessionById(
    id: number,
    userId: number,
    userSpecializationId: number,
  ) {
    try {
      let query = this.slotBookingMasterRepository
        .createQueryBuilder('sbm')
        .innerJoin(SlotTimeMaster, 'stm', 'sbm.slotId = stm.id')
        .innerJoin(EducatorMaster, 'em', 'em.userId = sbm.userId')
        .leftJoin(SlotGoalMapping, 'sgm', 'sbm.id = sgm.slotBookingId')
        .leftJoin(SubGoals, 'sg', 'sgm.subGoalId = sg.id')
        .leftJoin(Goals, 'g', 'sg.goalId = g.id')
        .select(
          `sbm.userId, DATE_FORMAT(sbm.bookingDate, "%M %d, %Y") bookingDate, sbm.attendance,
           sbm.toSpecializationId, stm.startTime,stm.endTime, ifnull(g.title,"-") goal, 
           IFNULL(GROUP_CONCAT(sg.title SEPARATOR ","), "-") subGoal,
           (CASE
               WHEN sbm.status is null THEN 'Pending'
              WHEN sbm.status = 0 THEN 'Pending'
              WHEN sbm.status = 1 THEN 'Done'
              WHEN sbm.status = 2 THEN 'Scheduled'
              END) AS sessionStatus,em.name AS conductedBy`,
        )
        .where('sbm.studentId = ' + id + ' AND sbm.sessionType = 2');

      if (userSpecializationId > 1 && userSpecializationId != 8) {
        query.andWhere('sbm.userId = ' + userId);
      }

      const studentSessions = await query.groupBy('sbm.id').getRawMany();

      studentSessions.map((item) => {
        item.isEdit = 0;
        if (userSpecializationId > 1) {
          item.isEdit = 1;
        }
      });

      return studentSessions;
    } catch (err) {
      if (err.status) throw err;
      if (err.response) {
        throw new HttpException(err.response.data.error, err.response.status);
      }
      throw new HttpException(err, HttpStatus.BAD_REQUEST);
    }
  }

  async getStudentAssessmentsById(
    id: number,
    userId: number,
    userSpecializationId: number,
  ) {
    try {
      const query = this.transferMappingRepository
        .createQueryBuilder('tm')
        .innerJoin(UserMaster, 'um', 'tm.toId = um.id')
        .innerJoin(EducatorMaster, 'edu', 'edu.userId = um.id')
        .select(
          '(case when tm.toSpecializationId = 1 then "Case Histroy" when tm.toSpecializationId = 2 then "OT Assessment" when tm.toSpecializationId = 3 then "Speech Assessment" when tm.toSpecializationId = 4 then "Special Educator Assessment" ELSE "" END) assessmentType, DATE_FORMAT(tm.createdAt, "%M %d, %Y") AS assessmentDate, ifnull(edu.name,"") AS user',
        )
        .where('tm.studentId = ' + id);

      if (userSpecializationId > 1 && userSpecializationId != 8) {
        query.andWhere('um.id = ' + userId);
      }

      const studentAssessment = await query.getRawMany();

      return studentAssessment;
    } catch (err) {
      if (err.status) throw err;
      if (err.response) {
        throw new HttpException(err.response.data.error, err.response.status);
      }
      throw new HttpException(err, HttpStatus.BAD_REQUEST);
    }
  }

  async getStudentRemarksById(
    id: number,
    userId: number,
    userSpecializationId: number,
  ) {
    try {
      const query = this.slotBookingMasterRepository
        .createQueryBuilder('sbm')
        .innerJoin(SlotGoalMapping, 'sgm', 'sgm.slotBookingId = sbm.id')
        .innerJoin(UserMaster, 'um', 'sbm.userId = um.id')
        .innerJoin(EducatorMaster, 'edu', 'edu.userId = um.id')
        .select(
          'sbm.id,sbm.userId, DATE_FORMAT(sgm.createdAt, "%M %d, %Y") createdDate, sbm.remarks, ifnull(edu.name,"") AS user',
        )
        .where('sbm.studentId = ' + id);

      if (userSpecializationId > 1 && userSpecializationId != 8) {
        query.andWhere('um.id = ' + userId);
      }

      const studentAssessment = await query.groupBy('sbm.id').getRawMany();

      return studentAssessment;
    } catch (err) {
      if (err.status) throw err;
      if (err.response) {
        throw new HttpException(err.response.data.error, err.response.status);
      }
      throw new HttpException(err, HttpStatus.BAD_REQUEST);
    }
  }

  async states() {
    try {
      const url = `${process.env.PI_API_BASE_URL}/State`;

      const response = await axios.get(url);

      return response.data;
    } catch (err) {
      if (err.status) throw err;
      if (err.response) {
        throw new HttpException(err.response.data.error, err.response.status);
      }
      throw new HttpException(err, HttpStatus.BAD_REQUEST);
    }
  }

  async districtByStateId(stateId: number) {
    try {
      const url = `${process.env.PI_API_BASE_URL}/District/GetDistrictByState/${stateId}`;

      const response = await axios.get(url);

      return response.data;
    } catch (err) {
      if (err.status) throw err;
      if (err.response) {
        throw new HttpException(err.response.data.error, err.response.status);
      }
      throw new HttpException(err, HttpStatus.BAD_REQUEST);
    }
  }

  async blockByDistrictId(districtId: number) {
    try {
      const url = `${process.env.PI_API_BASE_URL}/Block/GetBlockByDistrict/${districtId}`;

      const response = await axios.get(url);

      return response.data;
    } catch (err) {
      if (err.status) throw err;
      if (err.response) {
        throw new HttpException(err.response.data.error, err.response.status);
      }
      throw new HttpException(err, HttpStatus.BAD_REQUEST);
    }
  }
  async assignCaseManager(dto: AssignCaseManagerDto, loginUserId: number) {
    const queryRunner = this.studentRepository.manager.connection.createQueryRunner();

    await queryRunner.connect();
    await queryRunner.startTransaction();

    try {
      // Find current active mapping
      const currentMapping = await queryRunner.manager.findOne(
        StudentCaseManagerMapping,
        {
          where: { student: { id: String(dto.studentId) }, status: 1 },
        },
      );

      // Deactivate current mapping if exists
      if (currentMapping) {
        currentMapping.status = 0;
        await queryRunner.manager.save(currentMapping);
      }

      // Create new mapping
      const newMapping = new StudentCaseManagerMapping();
      newMapping.student = { id: dto.studentId } as any;
      newMapping.caseManager = { id: dto.caseManagerId } as any;
      newMapping.assignedBy = { id: loginUserId } as any;
      newMapping.status = 1;
      await queryRunner.manager.save(newMapping);

      // Update student record
      await queryRunner.manager.update(
        Student,
        { id: String(dto.studentId) },
        { caseManager: { id: String(dto.caseManagerId) } as any }
      );

      await queryRunner.commitTransaction();

      return {
        message: 'Case manager assigned successfully',
        success: true,
      };
    } catch (error) {
      await queryRunner.rollbackTransaction();
      throw new InternalServerErrorException(
        error.message || 'Failed to assign case manager',
      );
    } finally {
      await queryRunner.release();
    }
  }

  async getCaseManagerSpecialists(studentId: number, loginUserId: number) {
    try {
      const student = await this.studentRepository.findOne({
        where: { id: String(studentId) },
        relations: ['center', 'caseManager', 'createdBy'],
      });

      if (!student) {
        throw new HttpException('Student not found', HttpStatus.NOT_FOUND);
      }

      const query = this.studentRepository.manager.createQueryBuilder(UserMaster, 'user')
        .leftJoin('rolemaster', 'role', 'role.id = user.roleId')
        .innerJoin('userspecializationmapping', 'usm', 'usm.userId = user.id')
        .leftJoin('specializationmaster', 'spec', 'spec.id = usm.specializationId')
        .leftJoin('educatormaster', 'e', 'e.userId = user.id')
        .where('user.status = :status', { status: 1 })
        .andWhere('usm.specializationId NOT IN (:...excluded)', { excluded: [7, 8] }); // Exclude Center/Super Admin

      if (student.center) {
        query.andWhere('user.centerId = :centerId', { centerId: student.center.id });
      } else if (student.createdBy) {
        query.andWhere('user.createdBy = :createdBy', { createdBy: student.createdBy.id });
      } else {
        query.andWhere('user.createdBy = :createdBy', { createdBy: loginUserId });
      }

      const rawData = await query
        .select([
          'user.id AS userId',
          'e.name AS name',
          'role.name AS roleName',
          `GROUP_CONCAT(DISTINCT CONCAT(spec.id, ':', spec.name)) AS specializations`,
        ])
        .groupBy('user.id')
        .addGroupBy('role.name')
        .getRawMany();

      const finalData = rawData.map((item) => {
        return {
          userId: item.userId,
          name: item.name || null,
          role: item.roleName,
          specializations: item.specializations
            ? item.specializations.split(',').map((sp: string) => {
              const [id, name] = sp.split(':');
              return { id: Number(id), name };
            })
            : [],
          isCaseManager: student.caseManager?.id ? String(student.caseManager.id) === String(item.userId) : false,
        };
      });

      return {
        success: true,
        data: finalData,
      };
    } catch (error) {
      console.error('Get Case Manager Specialists Error:', error);
      throw new HttpException(
        error.message || 'Failed to fetch specialists list',
        error.status || HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }
}
