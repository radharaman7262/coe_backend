import { Module } from '@nestjs/common';
import { ClinicalPhysiologistService } from './clinical-physiologist.service';
import { ClinicalPhysiologistController } from './clinical-physiologist.controller';

@Module({
  controllers: [ClinicalPhysiologistController],
  providers: [ClinicalPhysiologistService],
})
export class ClinicalPhysiologistModule {}
