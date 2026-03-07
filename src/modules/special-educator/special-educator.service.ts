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
    } catch (error) {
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
    } catch (error) {
      await queryRunner.rollbackTransaction();
      throw new InternalServerErrorException(error.message);
    } finally {
      await queryRunner.release();
    }
  }
}
