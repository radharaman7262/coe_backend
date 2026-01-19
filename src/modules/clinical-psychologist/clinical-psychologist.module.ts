import { Module } from '@nestjs/common';
import { ClinicalPsychologistController } from './clinical-psychologist.controller';
import { ClinicalPsychologistService } from './clinical-psychologist.service';

@Module({
  controllers: [ClinicalPsychologistController],
  providers: [ClinicalPsychologistService],
})
export class ClinicalPsychologistModule {}
