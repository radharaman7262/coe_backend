import {
  BadRequestException,
  Injectable,
  InternalServerErrorException,
} from '@nestjs/common';
import { CreateSpecialEducatorDto } from './dto/create-special-educator.dto';
import { UpdateSpecialEducatorDto } from './dto/update-special-educator.dto';
import { SecLanguageReceptive } from './entities/sec-language-receptive.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { UpsertSecLanguageReceptiveDto } from './dto/upsert-sec-language-receptive.dto';

@Injectable()
export class SpecialEducatorService {
  constructor(
    @InjectRepository(SecLanguageReceptive)
    private readonly secLanguageReceptiveRepository: Repository<SecLanguageReceptive>,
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
}
