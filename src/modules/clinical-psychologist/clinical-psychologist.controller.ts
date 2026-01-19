import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
} from '@nestjs/common';
import { ClinicalPsychologistService } from './clinical-psychologist.service';
import { CreateClinicalPsychologistDto } from './dto/create-clinical-psychologist.dto';
import { UpdateClinicalPsychologistDto } from './dto/update-clinical-psychologist.dto';

@Controller('clinical-psychologist')
export class ClinicalPsychologistController {
  constructor(
    private readonly clinicalPsychologistService: ClinicalPsychologistService,
  ) {}

  @Post()
  create(@Body() createClinicalPhysiologistDto: CreateClinicalPsychologistDto) {
    return this.clinicalPsychologistService.create(
      createClinicalPhysiologistDto,
    );
  }

  @Get()
  findAll() {
    return this.clinicalPsychologistService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.clinicalPsychologistService.findOne(+id);
  }

  @Patch(':id')
  update(
    @Param('id') id: string,
    @Body() updateClinicalPhysiologistDto: UpdateClinicalPsychologistDto,
  ) {
    return this.clinicalPsychologistService.update(
      +id,
      updateClinicalPhysiologistDto,
    );
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.clinicalPsychologistService.remove(+id);
  }
}
