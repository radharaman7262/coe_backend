import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { ClinicalPhysiologistService } from './clinical-physiologist.service';
import { CreateClinicalPhysiologistDto } from './dto/create-clinical-physiologist.dto';
import { UpdateClinicalPhysiologistDto } from './dto/update-clinical-physiologist.dto';

@Controller('clinical-physiologist')
export class ClinicalPhysiologistController {
  constructor(private readonly clinicalPhysiologistService: ClinicalPhysiologistService) {}

  @Post()
  create(@Body() createClinicalPhysiologistDto: CreateClinicalPhysiologistDto) {
    return this.clinicalPhysiologistService.create(createClinicalPhysiologistDto);
  }

  @Get()
  findAll() {
    return this.clinicalPhysiologistService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.clinicalPhysiologistService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateClinicalPhysiologistDto: UpdateClinicalPhysiologistDto) {
    return this.clinicalPhysiologistService.update(+id, updateClinicalPhysiologistDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.clinicalPhysiologistService.remove(+id);
  }
}
