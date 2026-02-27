import { Module } from '@nestjs/common';
import { ClinicalPsychologistController } from './clinical-psychologist.controller';
import { ClinicalPsychologistService } from './clinical-psychologist.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import {
  FormMaster,
  SlotBookingMaster,
  TransferMapping,
} from '../slots/entities/slot.entity';
import { cache } from 'src/utils/cache';
import { CaseStudyStudentMapping } from './entities/caseStudyStudentMapping.entity';
import { CpChildInformation } from './entities/cpChildInformation.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      SlotBookingMaster,
      CaseStudyStudentMapping,
      CpChildInformation,
      TransferMapping,
      FormMaster,
    ]),
  ],
  controllers: [ClinicalPsychologistController],
  providers: [ClinicalPsychologistService, cache],
})
export class ClinicalPsychologistModule {}
