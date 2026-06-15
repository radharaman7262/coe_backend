import { Module } from '@nestjs/common';
import { ClinicalPsychologistController } from './clinical-psychologist.controller';
import { ClinicalPsychologistService } from './clinical-psychologist.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import {
  FormMaster,
  FormStepTracking,
  SlotBookingMaster,
  TransferMapping,
} from '../slots/entities/slot.entity';
import { cache } from 'src/utils/cache';
import { CaseStudyStudentMapping } from './entities/caseStudyStudentMapping.entity';
import { CpChildInformation } from './entities/cpChildInformation.entity';
import { LanguageMaster, Student } from '../students/entities/student.entity';
import { StudentCaseManagerMapping } from '../students/entities/student-case-manager-mapping.entity';
import {
  CpsDiagnosis,
  CpsFamilyHistory,
  CpsFineMotorCognition,
  CpsGeneralObservation,
  CpsGrossMotor,
  CpsLanguage,
  CpsMedicalHistory,
  CpsNeonatalHistory,
  CpsPerenatalBirthHistory,
  CpsPlayHistory,
  CpsPostNatalHistory,
  CpsScholasticHistory,
  CpsSelfHelp,
  CpsSocialDevelopment,
  CpsSocialEnvironmentalHistory,
} from './entities/clinical-psychologist.entity';
import {
  UserMaster,
  UserSpecializationMapping,
} from '../users/entities/user.entity';
import { SpecializationMaster } from '../roles/entities/role.entity';
import { CpsHomeEnvironment } from './entities/cpshome.entity';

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
      CpsSocialEnvironmentalHistory,
      CpsScholasticHistory,
      CpsPlayHistory,
      CpsGeneralObservation,
      CpsDiagnosis,
      FormStepTracking,
      SlotBookingMaster,
      TransferMapping,
      CpsHomeEnvironment,
      UserSpecializationMapping,
      LanguageMaster,
      StudentCaseManagerMapping,
    ]),
  ],
  controllers: [ClinicalPsychologistController],
  providers: [ClinicalPsychologistService, cache],
})
export class ClinicalPsychologistModule {}
