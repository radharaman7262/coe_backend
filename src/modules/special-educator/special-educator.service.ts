import {
  BadRequestException,
  Injectable,
  InternalServerErrorException,
} from '@nestjs/common';
import { CreateSpecialEducatorDto } from './dto/create-special-educator.dto';
import { UpdateSpecialEducatorDto } from './dto/update-special-educator.dto';
import { SecLanguageReceptive } from './entities/sec-language-receptive.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { Connection, Repository } from 'typeorm';
import { UpsertSecLanguageReceptiveDto } from './dto/upsert-sec-language-receptive.dto';
import { SecLanguageExpressive } from './entities/sec-language-expressive.entity';
import { UpsertSecLanguageExpressiveDto } from './dto/upsert-sec-language-expressive.dto';

import { UpsertSecVisualPerceptionDto } from './dto/upsert-sec-visual-perception.dto';
import { SecWriting } from './entities/sec-writing.entity';
import { UpsertSecWritingDto } from './dto/upsert-sec-writing.dto';
import { SecFunctionalReading } from './entities/sec-functional-reading.entity';
import { UpsertSecFunctionalReadingDto } from './dto/upsert-sec-functional-reading.dto';
import { SecReadingSkills } from './entities/sec-reading-skills.entity';
import { UpsertSecReadingSkillsDto } from './dto/upsert-sec-reading-skills.dto';
import { SecMathematicalSkills } from './entities/sec-mathematical-skills.entity';
import { UpsertSecMathematicalSkillsDto } from './dto/upsert-sec-mathematical-skills.dto';
import {
  SlotBookingMaster,
  TransferMapping,
} from '../slots/entities/slot.entity';
import { UpsertSecChildInformationDto } from './dto/upsert-sec-child-information.dto';
import { SecChildInformation } from './entities/sec-child-information.entity';
import { OtChildInformation } from './entities/ot-child-information.entity';
import { SpeechChildInformation } from './entities/speech-child-information.entity';
import { UpsertOtChildInformationDto } from './dto/upsert-ot-child-information.dto';
import { UpsertSpeechChildInformationDto } from './dto/upsert-speech-child-information.dto';
import { Student } from '../students/entities/student.entity';
import { CpsDiagnosis } from '../clinical-psychologist/entities/clinical-psychologist.entity';
import { SecVisualPerception } from './entities/sec-visual-perception.entity';

@Injectable()
export class SpecialEducatorService {
  constructor(
    @InjectRepository(SecLanguageReceptive)
    private readonly secLanguageReceptiveRepository: Repository<SecLanguageReceptive>,
    @InjectRepository(SecLanguageExpressive)
    private readonly secLanguageExpressiveRepository: Repository<SecLanguageExpressive>,
    @InjectRepository(SecVisualPerception)
    private readonly secVisualPerceptionRepository: Repository<SecVisualPerception>,
    @InjectRepository(SecWriting)
    private readonly secWritingRepository: Repository<SecWriting>,
    @InjectRepository(SecFunctionalReading)
    private readonly secFunctionalReadingRepository: Repository<SecFunctionalReading>,
    @InjectRepository(SecReadingSkills)
    private readonly secReadingSkillsRepository: Repository<SecReadingSkills>,
    @InjectRepository(SecMathematicalSkills)
    private readonly secMathematicalSkillsRepository: Repository<SecMathematicalSkills>,
    private readonly connection: Connection,
    @InjectRepository(TransferMapping)
    private readonly transferMappingRepository: Repository<TransferMapping>,
    @InjectRepository(SlotBookingMaster)
    private readonly slotBookingMasterRepository: Repository<SlotBookingMaster>,
    @InjectRepository(SecChildInformation)
    private readonly secChildInformationRepository: Repository<SecChildInformation>,
    @InjectRepository(OtChildInformation)
    private readonly otChildInformationRepository: Repository<OtChildInformation>,
    @InjectRepository(SpeechChildInformation)
    private readonly speechChildInformationRepository: Repository<SpeechChildInformation>,
    @InjectRepository(Student)
    private readonly studentRepository: Repository<Student>,
    @InjectRepository(CpsDiagnosis)
    private readonly cpsDiagnosisRepository: Repository<CpsDiagnosis>,
  ) {}

  protected async baseUpsert(
    repository: Repository<any>,
    dto: any,
    loginUserId: number,
  ) {
    try {
      if (!dto?.studentId) {
        throw new BadRequestException('studentId is required');
      }

      let record = await repository.findOne({
        where: {
          studentId: dto.studentId,
          createdBy: loginUserId,
        },
      });

      let operation: 'CREATED' | 'UPDATED';

      // UPDATE
      if (record) {
        Object.assign(record, dto);
        record.updatedBy = loginUserId;

        record = await repository.save(record);
        operation = 'UPDATED';
      } else {
        // CREATE
        record = repository.create({
          ...dto,
          createdBy: loginUserId,
          updatedBy: loginUserId,
          status: 1,
        });

        record = await repository.save(record);
        operation = 'CREATED';
      }

      return {
        operation,
        data: record,
      };
    } catch (error: any) {
      console.error('BaseUpsert Error:', error);
      throw new InternalServerErrorException(
        error?.message || 'Internal Server Error',
      );
    }
  }

  async upsertSecLanguageReceptive(
    dto: UpsertSecLanguageReceptiveDto,
    loginUserId: number,
  ) {
    return this.baseUpsert(
      this.secLanguageReceptiveRepository,
      dto,
      loginUserId,
    );
  }

  async upsertSecLanguageExpressive(
    dto: UpsertSecLanguageExpressiveDto,
    loginUserId: number,
  ) {
    return this.baseUpsert(
      this.secLanguageExpressiveRepository,
      dto,
      loginUserId,
    );
  }

  async upsertSecVisualPerception(
    dto: UpsertSecVisualPerceptionDto,
    loginUserId: number,
  ) {
    return this.baseUpsert(
      this.secVisualPerceptionRepository,
      dto,
      loginUserId,
    );
  }

  async upsertSecWriting(dto: UpsertSecWritingDto, loginUserId: number) {
    return this.baseUpsert(this.secWritingRepository, dto, loginUserId);
  }

  async upsertSecFunctionalReading(
    dto: UpsertSecFunctionalReadingDto,
    loginUserId: number,
  ) {
    return this.baseUpsert(
      this.secFunctionalReadingRepository,
      dto,
      loginUserId,
    );
  }

  async upsertSecReadingSkills(
    dto: UpsertSecReadingSkillsDto,
    loginUserId: number,
  ) {
    return this.baseUpsert(this.secReadingSkillsRepository, dto, loginUserId);
  }

  async upsertSecMathematicalSkills(
    dto: UpsertSecMathematicalSkillsDto,
    loginUserId: number,
  ) {
    const queryRunner =
      this.secMathematicalSkillsRepository.manager.connection.createQueryRunner();

    await queryRunner.connect();
    await queryRunner.startTransaction();

    try {
      // 1️⃣ Mathematical Skills Save
      const result = await this.baseUpsert(
        queryRunner.manager.getRepository(SecMathematicalSkills),
        dto,
        loginUserId,
      );

      // 2️⃣ Slot Booking update
      await queryRunner.manager.update(
        SlotBookingMaster,
        {
          student: { id: dto.studentId },
          user: { id: loginUserId },
          sessionType: 1,
        },
        {
          status: '1',
        },
      );

      // 3️⃣ Transfer Mapping update
      await queryRunner.manager.update(
        TransferMapping,
        {
          student: { id: dto.studentId },
          toUser: { id: loginUserId },
          finalSubmit: '0',
        },
        {
          status: '1',
          finalSubmit: '1',
        },
      );

      await queryRunner.commitTransaction();

      return result;
    } catch (error: any) {
      await queryRunner.rollbackTransaction();
      throw new InternalServerErrorException(error.message);
    } finally {
      await queryRunner.release();
    }
  }

  // UPSERT
  async upsertSecChildInfo(dto: UpsertSecChildInformationDto, userId: number) {
    try {
      let record = await this.secChildInformationRepository.findOne({
        where: { studentId: dto.studentId },
      });

      // UPDATE
      if (record) {
        Object.assign(record, dto);
        record.updatedBy = userId;

        record = await this.secChildInformationRepository.save(record);

        return {
          success: true,
          message: 'Child Information Updated Successfully',
          data: record,
        };
      }

      // CREATE
      record = this.secChildInformationRepository.create({
        ...dto,
        createdBy: userId,
      });

      record = await this.secChildInformationRepository.save(record);

      return {
        success: true,
        message: 'Child Information Created Successfully',
        data: record,
      };
    } catch (error: any) {
      throw new InternalServerErrorException(error.message);
    }
  }

  async upsertOtChildInfo(dto: UpsertOtChildInformationDto, userId: number) {
    try {
      let record = await this.otChildInformationRepository.findOne({
        where: { studentId: dto.studentId },
      });

      // UPDATE
      if (record) {
        Object.assign(record, dto);
        record.updatedBy = userId;

        record = await this.otChildInformationRepository.save(record);

        return {
          success: true,
          message: 'Child Information Updated Successfully',
          data: record,
        };
      }

      // CREATE
      record = this.otChildInformationRepository.create({
        ...dto,
        createdBy: userId,
      });

      record = await this.otChildInformationRepository.save(record);

      return {
        success: true,
        message: 'Child Information Created Successfully',
        data: record,
      };
    } catch (error: any) {
      throw new InternalServerErrorException(error.message);
    }
  }

  async upsertSpeechChildInfo(
    dto: UpsertSpeechChildInformationDto,
    userId: number,
  ) {
    try {
      let record = await this.speechChildInformationRepository.findOne({
        where: { studentId: dto.studentId },
      });

      // UPDATE
      if (record) {
        Object.assign(record, dto);
        record.updatedBy = userId;

        record = await this.speechChildInformationRepository.save(record);

        return {
          success: true,
          message: 'Child Information Updated Successfully',
          data: record,
        };
      }

      // CREATE
      record = this.speechChildInformationRepository.create({
        ...dto,
        createdBy: userId,
      });

      record = await this.speechChildInformationRepository.save(record);

      return {
        success: true,
        message: 'Child Information Created Successfully',
        data: record,
      };
    } catch (error: any) {
      throw new InternalServerErrorException(error.message);
    }
  }

  calculateAge(dob: Date): number {
    const today = new Date();
    const birthDate = new Date(dob);

    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();

    if (
      monthDiff < 0 ||
      (monthDiff === 0 && today.getDate() < birthDate.getDate())
    ) {
      age--;
    }

    return age;
  }

  async findByStudentIdSec(studentId: number) {
    try {
      const result = await this.studentRepository
        .createQueryBuilder('student')
        .leftJoin('secchildinformation', 'sec', 'sec.studentId = student.id')
        .select([
          'student.id AS studentId',
          'student.name AS name',
          'student.gender AS gender',
          'student.dob AS dob',
          'sec.areaOfConcern AS areaOfConcern',
        ])
        .where('student.id = :studentId', { studentId })
        .getRawOne();

      if (!result) {
        return {
          message: 'Student not found',
          data: null,
        };
      }

      const data = {
        studentId: result.studentId,
        name: result.name,
        gender: result.gender,
        dob: result.dob,
        age: this.calculateAge(result.dob),
        areaOfConcern: result.areaOfConcern || null,
      };

      return {
        data,
      };
    } catch (error: any) {
      throw new InternalServerErrorException({
        success: false,
        message: 'Failed to fetch student',
        error: error.message,
      });
    }
  }

  async findByStudentIdOt(studentId: number) {
    try {
      const result = await this.studentRepository
        .createQueryBuilder('student')
        .leftJoin('otchildinformation', 'ot', 'ot.studentId = student.id')
        .leftJoin('cpsdiagnosis', 'diag', 'diag.studentId = student.id')
        .select([
          'student.id AS studentId',
          'student.name AS name',
          'student.gender AS gender',
          'student.dob AS dob',

          'ot.referralSource AS referralSource',
          'ot.informant AS informant',
          'ot.modeOfAssessment AS modeOfAssessment',

          'diag.diagnosis AS diagnosis',
        ])

        .where('student.id = :studentId', { studentId })
        .getRawOne();

      if (!result) {
        return {
          message: 'Student not found',
          data: null,
        };
      }

      const data = {
        studentId: result.studentId,
        name: result.name,
        gender: result.gender,
        dob: result.dob,
        age: this.calculateAge(result.dob),

        referralSource: result.referralSource || null,
        informant: result.informant || null,
        modeOfAssessment: result.modeOfAssessment || null,

        diagnosis: result.diagnosis || null,
      };

      return {
        data,
      };
    } catch (error: any) {
      throw new InternalServerErrorException({
        success: false,
        message: 'Failed to fetch Child Data',
        error: error.message,
      });
    }
  }

  async findByStudentIdSpeech(studentId: number) {
    try {
      const result = await this.studentRepository
        .createQueryBuilder('student')
        .leftJoin(
          'speechchildinformation',
          'speech',
          'speech.studentId = student.id',
        )
        .leftJoin('cpsdiagnosis', 'diag', 'diag.studentId = student.id')
        .select([
          'student.id AS studentId',
          'student.name AS name',
          'student.gender AS gender',
          'student.dob AS dob',

          'speech.primaryConcern AS primaryConcern',
          'speech.languageAtHome AS languageAtHome',
          'speech.diagnosis AS speechDiagnosis',

          'diag.diagnosis AS diagnosis',
        ])

        .where('student.id = :studentId', { studentId })
        .getRawOne();

      if (!result) {
        return {
          message: 'Student not found',
          data: null,
        };
      }

      const data = {
        studentId: result.studentId,
        name: result.name,
        gender: result.gender,
        dob: result.dob,
        age: this.calculateAge(result.dob),
        primaryConcern: result.primaryConcern || null,
        languageAtHome: result.languageAtHome || null,
        speechDiagnosis: result.speechDiagnosis || null,

        diagnosis: result.diagnosis || null,
      };

      return {
        data,
      };
    } catch (error: any) {
      throw new InternalServerErrorException({
        success: false,
        message: 'Failed to fetch Child Data',
        error: error.message,
      });
    }
  }
}
