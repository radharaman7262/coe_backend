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
import { Student } from '../students/entities/student.entity';
import {
  CpsFineMotorCognition,
  CpsGrossMotor,
  CpsLanguage,
  CpsNeonatalHistory,
  CpsPerenatalBirthHistory,
  CpsPostNatalHistory,
  CpsSelfHelp,
  CpsSocialDevelopment,
} from './entities/clinical-psychologist.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      SlotBookingMaster,
      CaseStudyStudentMapping,
      CpChildInformation,
      TransferMapping,
      FormMaster,
      Student,
      CpsPerenatalBirthHistory,
      CpsNeonatalHistory,
      CpsPostNatalHistory,
      CpsGrossMotor,
      CpsFineMotorCognition,
      CpsLanguage,
      CpsSocialDevelopment,
      CpsSelfHelp,
    ]),
  ],
  controllers: [ClinicalPsychologistController],
  providers: [ClinicalPsychologistService, cache],
})
export class ClinicalPsychologistModule {}
