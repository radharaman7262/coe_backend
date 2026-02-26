import {
  HttpException,
  HttpStatus,
  Injectable,
  InternalServerErrorException,
} from '@nestjs/common';
import { CreateClinicalPsychologistDto } from './dto/create-clinical-psychologist.dto';
import { UpdateClinicalPsychologistDto } from './dto/update-clinical-psychologist.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { cache } from 'src/utils/cache';
import {
  SlotBookingMaster,
  SlotTimeMaster,
} from '../slots/entities/slot.entity';
import { Connection, Repository } from 'typeorm';
import { UserMaster } from '../users/entities/user.entity';
import { Student } from '../students/entities/student.entity';
import { calculateOffset } from 'src/utils/utils';
import { CaseStudyStudentMapping } from './entities/caseStudyStudentMapping.entity';
import { UpsertCaseStudyDto } from './dto/upsert-case-study.dto';

@Injectable()
export class ClinicalPsychologistService {
  constructor(
    @InjectRepository(SlotBookingMaster)
    private readonly slotBookingMasterRepository: Repository<SlotBookingMaster>,
    private readonly studentRepository: Repository<SlotBookingMaster>,
    @InjectRepository(CaseStudyStudentMapping)
    private readonly caseStudyRepository: Repository<CaseStudyStudentMapping>,
    private readonly cache: cache,
    private readonly connection: Connection,
  ) {}

  async upcomingSession(userId: number, page: number, limit: number) {
    try {
      const specialization = await this.connection.query(
        `SELECT sm.id,sm.name,usm.userId FROM userspecializationmapping usm
          INNER JOIN specializationmaster sm ON sm.id = usm.specializationId
          WHERE usm.userId = ?`,
        [userId],
      );
      const offset = calculateOffset(page, limit);

      const baseFrom = ` FROM slotbookingmaster sbm
                          INNER JOIN usermaster um ON um.id = sbm.userId
                          INNER JOIN slottimemaster stm ON stm.id = sbm.slotId 
                          INNER JOIN studentmaster sm ON sm.id = sbm.studentId
                          WHERE sbm.userId = ? 
                          AND sbm.STATUS = 0 `;

      // ✅ TOTAL COUNT QUERY
      const countQuery = `SELECT COUNT(*) AS total ${baseFrom}`;
      const totalResult = await this.connection.query(countQuery, [userId]);
      const total = totalResult[0].total;

      // ✅ DATA QUERY WITH PAGINATION
      const dataQuery = ` SELECT 
        TRIM(CONCAT(COALESCE(um.firstName,''),' ',COALESCE(um.lastName,''))) AS userName,
        sm.id AS studentId, 
        sm.name AS studentName,
        stm.startTime, 
        stm.endTime, 
        sbm.bookingDate
      ${baseFrom}
      LIMIT ? OFFSET ?
    `;

      const data = await this.connection.query(dataQuery, [
        userId,
        +limit,
        offset,
      ]);
      // ✅ Convert specialization to comma string
      const specializationNames = specialization.map((s) => s.name).join(', ');

      // ✅ Attach to each record
      const updatedData = data.map((item) => ({
        ...item,
        specialization: specializationNames,
      }));
      return {
        total,
        page,
        limit,
        data: updatedData,
      };
    } catch (err) {
      if (err.status) throw err;
      if (err.response) {
        throw new HttpException(err.response.data.error, err.response.status);
      }
      throw new HttpException(err, HttpStatus.BAD_REQUEST);
    }
  }

  async stats(userId: number) {
    try {
      const sql = `SELECT
                    (SELECT COUNT(*) 
                    FROM casestudystudentmapping csm 
                    WHERE csm.createdBy = ?) AS historyForm,

                    (SELECT COUNT(DISTINCT sb.studentId) 
                    FROM slotbookingmaster sb 
                    WHERE sb.userId = ?) AS assignedStudents,

                    (SELECT COUNT(*) 
                    FROM transfermapping tm 
                    WHERE tm.fromId = ?) AS completedAssessment `;
      const result = await this.connection.query(sql, [userId, userId, userId]);
      return {
        assignedStudents: result[0]?.assignedStudents,
        historyForm: result[0]?.historyForm,
        assessmentDue:
          Number(result[0]?.assignedStudents) -
          Number(result[0]?.completedAssessment),
      };
    } catch (err) {
      if (err.status) throw err;
      if (err.response) {
        throw new HttpException(err.response.data.error, err.response.status);
      }
      throw new HttpException(err, HttpStatus.BAD_REQUEST);
    }
  }

  // UPSERT
  async upsert(
    dto: UpsertCaseStudyDto & {
      createdBy?: number;
      updatedBy?: number;
    },
  ) {
    try {
      // check existing record by studentId
      let record = await this.caseStudyRepository.findOne({
        where: { studentId: dto.studentId },
      });

      if (record) {
        // UPDATE
        record.refUserId = dto.refUserId ?? record.refUserId;
        record.nicu = dto.nicu ?? record.nicu;
        record.duration = dto.duration ?? record.duration;
        record.informant = dto.informant ?? record.informant;
        record.modeOfAssessment =
          dto.modeOfAssessment ?? record.modeOfAssessment;
        record.status = dto.status ?? record.status;
        record.updatedBy = dto.updatedBy;

        record = await this.caseStudyRepository.save(record);

        return {
          success: true,
          message: 'Case Study Updated Successfully',
          data: record,
        };
      }

      // CREATE
      const newRecord = this.caseStudyRepository.create({
        refUserId: dto.refUserId,
        studentId: dto.studentId,
        nicu: dto.nicu,
        duration: dto.duration,
        informant: dto.informant,
        modeOfAssessment: dto.modeOfAssessment,
        status: dto.status ?? 1,
        createdBy: dto.createdBy,
        updatedBy: dto.updatedBy,
      });

      const savedRecord = await this.caseStudyRepository.save(newRecord);

      return {
        success: true,
        message: 'Case Study Created Successfully',
        data: savedRecord,
      };
    } catch (error) {
      throw new InternalServerErrorException(
        error.message || 'Failed to upsert case study',
      );
    }
  }
}
