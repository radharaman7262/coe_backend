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
import { JwtAuthGuard } from '../auth/guards/auth-roles.guard';
import { UpsertCaseStudyDto } from './dto/upsert-case-study.dto';
import { UpsertCpChildInformationDto } from './dto/upsert-cp-child-information.dto';

@Controller('clinical-psychologist')
export class ClinicalPsychologistController {
  constructor(
    private readonly clinicalPsychologistService: ClinicalPsychologistService,
  ) {}

  @UseGuards(JwtAuthGuard)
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

  //Dashboard Stats
  @UseGuards(JwtAuthGuard)
  @Get('stats')
  async stats(@Req() req: Request) {
    const userId = (req as any).user?.id;
    return this.clinicalPsychologistService.stats(userId);
  }

  @UseGuards(JwtAuthGuard)
  @Get('assessments')
  @ApiQuery({ name: 'page', required: false, default: 1 })
  @ApiQuery({ name: 'limit', required: false, default: 10 })
  @ApiQuery({ name: 'search', required: false })
  @ApiQuery({ name: 'status', required: false })
  async assessments(
    @Req() req: Request,
    @Query('page') page = 1,
    @Query('limit') limit = 10,
    @Query('search') search: string,
    @Query('status') status: 0,
  ) {
    const userId = (req as any).user?.id;
    return this.clinicalPsychologistService.assessments(
      userId,
      page,
      limit,
      search,
      status,
    );
  }

  @UseGuards(JwtAuthGuard)
  @Get('form-list/:studentId')
  async formList(@Req() req: any, @Param('studentId') studentId: string) {
    const userId = (req as any).user?.id;
    return this.clinicalPsychologistService.formList(
      userId,
      studentId,
      req.user.roleId,
    );
  }

  @UseGuards(JwtAuthGuard)
  @Post('student-information')
  @HttpCode(HttpStatus.OK)
  async upsert(@Body() dto: UpsertCpChildInformationDto, @Req() req: any) {
    const userId = req.user.userId;

    return this.clinicalPsychologistService.upsert(dto, userId);
  }

  @UseGuards(JwtAuthGuard)
  @Get(':studentId')
  async findByStudentId(@Param('studentId') studentId: number) {
    return this.clinicalPsychologistService.findByStudentId(studentId);
  }
}
