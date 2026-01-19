import { PartialType } from '@nestjs/swagger';
import { CreateClinicalPsychologistDto } from './create-clinical-psychologist.dto';

export class UpdateClinicalPsychologistDto extends PartialType(
  CreateClinicalPsychologistDto,
) {}
