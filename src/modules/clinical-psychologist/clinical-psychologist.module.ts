import { Module } from '@nestjs/common';
import { ClinicalPsychologistController } from './clinical-psychologist.controller';
import { ClinicalPsychologistService } from './clinical-psychologist.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { SlotBookingMaster } from '../slots/entities/slot.entity';
import { cache } from 'src/utils/cache';
import { CaseStudyStudentMapping } from './entities/caseStudyStudentMapping.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([SlotBookingMaster, CaseStudyStudentMapping]),
  ],
  controllers: [ClinicalPsychologistController],
  providers: [ClinicalPsychologistService, cache],
})
export class ClinicalPsychologistModule {}
