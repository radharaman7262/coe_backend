import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  Req,
  Query,
  UseGuards,
  Put,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import { ClinicalPsychologistService } from './clinical-psychologist.service';
import { CreateClinicalPsychologistDto } from './dto/create-clinical-psychologist.dto';
import { UpdateClinicalPsychologistDto } from './dto/update-clinical-psychologist.dto';
import { ApiQuery } from '@nestjs/swagger';
import { JwtAuthGuard } from '../auth/access-control/jwt-auth.guard';
import { UpsertCaseStudyDto } from './dto/upsert-case-study.dto';

@Controller('clinical-psychologist')
export class ClinicalPsychologistController {
  constructor(
    private readonly clinicalPsychologistService: ClinicalPsychologistService,
  ) {}

  @Get('upcoming-session')
  @ApiQuery({ name: 'page', required: false, default: 1 })
  @ApiQuery({ name: 'limit', required: false, default: 10 })
  async upcomingSession(
    @Req() req: Request,
    @Query('page') page = 1,
    @Query('limit') limit = 10,
  ) {
    const userId = (req as any).user?.id;

    return this.clinicalPsychologistService.upcomingSession(
      userId,
      page,
      limit,
    );
  }
  //@UseGuards(JwtAuthGuard)
  @Put('upsert')
  @HttpCode(HttpStatus.OK)
  async upsertCaseStudy(@Body() dto: UpsertCaseStudyDto, @Req() req: any) {
    const uid = 30; //req.user?.userId; // from JWT payload

    return this.clinicalPsychologistService.upsert({
      ...dto,
      createdBy: uid,
      updatedBy: uid,
    });
  }
}
