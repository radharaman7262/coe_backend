import {
  HttpException,
  HttpStatus,
  Injectable,
  InternalServerErrorException,
  NotFoundException,
} from '@nestjs/common';
import { CreateClinicalPsychologistDto } from './dto/create-clinical-psychologist.dto';
import { UpdateClinicalPsychologistDto } from './dto/update-clinical-psychologist.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { cache } from 'src/utils/cache';
import { SlotBookingMaster } from '../slots/entities/slot.entity';
import { Repository } from 'typeorm';
import { CaseStudyStudentMapping } from './entities/caseStudyStudentMapping.entity';
import { UpsertCaseStudyDto } from './dto/upsert-case-study.dto';
import { CpChildInformation } from './entities/cpChildInformation.entity';
import { UpsertCpChildInformationDto } from './dto/upsert-cp-child-information.dto';

@Injectable()
export class ClinicalPsychologistService {
  constructor(
    @InjectRepository(SlotBookingMaster)
    private readonly studentRepository: Repository<SlotBookingMaster>,
    @InjectRepository(CpChildInformation)
    private readonly caseStudyRepository: Repository<CpChildInformation>,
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
  async upsert(dto: UpsertCpChildInformationDto, userId: number) {
    try {
      let record = await this.caseStudyRepository.findOne({
        where: { studentId: dto.studentId },
      });

      // UPDATE
      if (record) {
        Object.assign(record, dto);
        record.updatedBy = userId;

        record = await this.caseStudyRepository.save(record);

        return {
          success: true,
          message: 'Child Information Updated Successfully',
          data: record,
        };
      }

      // CREATE
      record = this.caseStudyRepository.create({
        ...dto,
        createdBy: userId,
        updatedBy: userId,
      });

      record = await this.caseStudyRepository.save(record);

      return {
        success: true,
        message: 'Child Information Created Successfully',
        data: record,
      };
    } catch (error) {
      throw new InternalServerErrorException(error.message);
    }
  }

  // GET BY STUDENT ID
  async findByStudentId(studentId: number) {
    try {
      const record = await this.caseStudyRepository.findOne({
        where: { studentId },
        relations: ['student', 'createdByUser', 'updatedByUser'],
      });

      if (!record) {
        return {
          success: false,
          message: 'Child Information not found',
          data: null,
        };
      }

      // Flatten response
      const flatData = {
        id: record.id,

        // Child Information fields
        referredBy: record.referredBy,
        dateOfVisit: record.dateOfVisit,
        informantNameRelationship: record.informantNameRelationship,
        reliabilityOfInformant: record.reliabilityOfInformant,
        chiefComplaints: record.chiefComplaints,
        ageWhenProblemRecognized: record.ageWhenProblemRecognized,
        onset: record.onset,
        course: record.course,
        progress: record.progress,
        predisposingFactors: record.predisposingFactors,
        precipitatingFactors: record.precipitatingFactors,
        perpetuatingFactors: record.perpetuatingFactors,

        // Student fields
        studentId: record.student?.id,
        studentName: record.student?.name,
        gender: record.student?.gender,
        dob: record.student?.dob,
        fatherName: record.student?.fatherName,
        motherName: record.student?.motherName,
        fatherOccupation: record.student?.fatherOccupation,
        motherOccupation: record.student?.motherOccupation,
        schoolName: record.student?.schoolName,

        // Created By
        createdBy: record.createdByUser?.id,
        createdByName: record.createdByUser
          ? `${record.createdByUser.firstName} ${record.createdByUser.lastName}`
          : null,

        // Updated By
        updatedBy: record.updatedByUser?.id,
        updatedByName: record.updatedByUser
          ? `${record.updatedByUser.firstName} ${record.updatedByUser.lastName}`
          : null,

        createdAt: record.createdAt,
        updatedAt: record.updatedAt,
      };

      return {
        success: true,
        message: 'Success',
        data: flatData,
      };
    } catch (error) {
      throw new InternalServerErrorException({
        success: false,
        message: 'Failed to fetch Child Information',
        error: error.message,
      });
    }
  }
}
