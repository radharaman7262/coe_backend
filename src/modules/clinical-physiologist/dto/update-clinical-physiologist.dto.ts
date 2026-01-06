import { PartialType } from '@nestjs/swagger';
import { CreateClinicalPhysiologistDto } from './create-clinical-physiologist.dto';

export class UpdateClinicalPhysiologistDto extends PartialType(CreateClinicalPhysiologistDto) {}
