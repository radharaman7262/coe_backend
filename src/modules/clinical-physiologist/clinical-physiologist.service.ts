import { Injectable } from '@nestjs/common';
import { CreateClinicalPhysiologistDto } from './dto/create-clinical-physiologist.dto';
import { UpdateClinicalPhysiologistDto } from './dto/update-clinical-physiologist.dto';

@Injectable()
export class ClinicalPhysiologistService {
  create(createClinicalPhysiologistDto: CreateClinicalPhysiologistDto) {
    return 'This action adds a new clinicalPhysiologist';
  }

  findAll() {
    return `This action returns all clinicalPhysiologist`;
  }

  findOne(id: number) {
    return `This action returns a #${id} clinicalPhysiologist`;
  }

  update(id: number, updateClinicalPhysiologistDto: UpdateClinicalPhysiologistDto) {
    return `This action updates a #${id} clinicalPhysiologist`;
  }

  remove(id: number) {
    return `This action removes a #${id} clinicalPhysiologist`;
  }
}
