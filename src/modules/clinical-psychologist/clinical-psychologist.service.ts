import { Injectable } from '@nestjs/common';
import { CreateClinicalPsychologistDto } from './dto/create-clinical-psychologist.dto';
import { UpdateClinicalPsychologistDto } from './dto/update-clinical-psychologist.dto';

@Injectable()
export class ClinicalPsychologistService {
  create(createClinicalPsychologistDto: CreateClinicalPsychologistDto) {
    return 'This action adds a new clinicalPhysiologist';
  }

  findAll() {
    return `This action returns all clinicalPhysiologist`;
  }

  findOne(id: number) {
    return `This action returns a #${id} clinicalPhysiologist`;
  }

  update(
    id: number,
    updateClinicalPhysiologistDto: UpdateClinicalPsychologistDto,
  ) {
    return `This action updates a #${id} clinicalPhysiologist`;
  }

  remove(id: number) {
    return `This action removes a #${id} clinicalPhysiologist`;
  }
}
