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
import { SlotBookingMaster } from '../slots/entities/slot.entity';
import { Repository } from 'typeorm';
import { CaseStudyStudentMapping } from './entities/caseStudyStudentMapping.entity';
import { UpsertCaseStudyDto } from './dto/upsert-case-study.dto';

@Injectable()
export class ClinicalPsychologistService {
  constructor(
    @InjectRepository(SlotBookingMaster)
    private readonly studentRepository: Repository<SlotBookingMaster>,
    @InjectRepository(CaseStudyStudentMapping)
    private readonly caseStudyRepository: Repository<CaseStudyStudentMapping>,
    private readonly cache: cache,
  ) {}
  async upcomingSession(userId: number, page: number, limit: number) {
    try {
      // let queryBuilder = this.subjectRepository
      //   .createQueryBuilder('sm')
      //   .select(['sm.id AS subjectId', 'sm.name AS subject'])
      //   .innerJoin(
      //     GradeSubjectMapping,
      //     'sgm',
      //     '(sm.id = sgm.subjectId or sgm.subjectId = sm.parentSubjectId)',
      //   )
      //   .where('sm.id >= 1');
      // if (gradeId && gradeId > 0) {
      //   queryBuilder = queryBuilder.andWhere('sgm.gradeId = ' + gradeId);
      // }
      // if (isParent && isParent == 1) {
      //   queryBuilder = queryBuilder.andWhere('sm.id = sm.parentSubjectId');
      // }
      // queryBuilder = queryBuilder.groupBy('sm.id');
      // let offset = 0;
      // if (page) {
      //   page = page - 1;
      // }
      // if (limit) {
      //   limit = limit;
      // }
      // offset = page * limit;
      // let subjects = await queryBuilder
      //   .offset(offset)
      //   .limit(limit)
      //   .getRawMany();
      // const subjectCount = await queryBuilder.getCount();
      // if (subjectCount == 0) {
      //   subjects = [];
      // }
      // const finalResponse: any = {};
      // finalResponse.totalCount = subjectCount;
      // finalResponse.result = subjects;
      // finalResponse.page = page + 1;
      // finalResponse.limit = limit;
      // return finalResponse;
    } catch (err) {
      if (err.status) {
        throw err;
      }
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
