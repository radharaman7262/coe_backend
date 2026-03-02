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
  CpsFamilyHistory,
  CpsFineMotorCognition,
  CpsGrossMotor,
  CpsLanguage,
  CpsMedicalHistory,
  CpsNeonatalHistory,
  CpsPerenatalBirthHistory,
  CpsPostNatalHistory,
  CpsSelfHelp,
  CpsSocialDevelopment,
} from './entities/clinical-psychologist.entity';
import { UserMaster } from '../users/entities/user.entity';
import { SpecializationMaster } from '../roles/entities/role.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      SlotBookingMaster,
      CaseStudyStudentMapping,
      CpChildInformation,
      TransferMapping,
      FormMaster,
      Student,
      UserMaster,
      SpecializationMaster,
      CpsPerenatalBirthHistory,
      CpsNeonatalHistory,
      CpsPostNatalHistory,
      CpsGrossMotor,
      CpsFineMotorCognition,
      CpsLanguage,
      CpsSocialDevelopment,
      CpsSelfHelp,
      CpsMedicalHistory,
      CpsFamilyHistory,
    ]),
  ],
  controllers: [ClinicalPsychologistController],
  providers: [ClinicalPsychologistService, cache],
})
export class ClinicalPsychologistModule {}
