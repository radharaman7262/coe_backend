import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Req,
  Query,
  UseGuards,
  HttpCode,
  HttpStatus,
  UseInterceptors,
  UploadedFile,
  BadRequestException,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { diskStorage } from 'multer';
import { extname } from 'path';
import { ClinicalPsychologistService } from './clinical-psychologist.service';
import { CreateClinicalPsychologistDto } from './dto/create-clinical-psychologist.dto';
import { UpdateClinicalPsychologistDto } from './dto/update-clinical-psychologist.dto';
import { ApiBody, ApiOperation, ApiQuery, ApiResponse } from '@nestjs/swagger';
import { JwtAuthGuard } from '../auth/guards/auth-roles.guard';
import { UpsertCaseStudyDto } from './dto/upsert-case-study.dto';
import { UpsertCpChildInformationDto } from './dto/upsert-cp-child-information.dto';
import { UpsertCpsPerenatalBirthHistoryDto } from './dto/upsert-cps-perenatal-birth-history.dto';
import { UpsertCpsNeonatalHistoryDto } from './dto/upsert-cps-neonatal-history.dto';
import { UpsertCpsPostNatalHistoryDto } from './dto/upsert-cps-post-natal-history.dto';
import { UpsertCpsGrossMotorDto } from './dto/upsert-cps-gross-motor.dto';
import { UpsertCpsFineMotorCognitionDto } from './dto/upsert-cps-fine-motor-cognition.dto';
import { UpsertCpsLanguageDto } from './dto/upsert-cps-language.dto';
import { UpsertCpsSocialDevelopmentDto } from './dto/upsert-cps-social-development.dto';
import { UpsertCpsSelfHelpDto } from './dto/upsert-cps-self-help.dto';
import { UpsertCpsMedicalHistoryDto } from './dto/upsert-cps-medical-history.dto';
import { UpsertCpsFamilyHistoryDto } from './dto/upsert-cps-family-history.dto';
import { MapStudentDto } from './dto/map-student.dto';
import { UpsertCpsSocialEnvironmentalHistoryDto } from './dto/upsert-cps-social-environmental-history.dto';
import { UpsertCpsScholasticHistoryDto } from './dto/upsert-cps-scholastic-history.dto';
import { UpsertCpsPlayHistoryDto } from './dto/upsert-cps-play-history.dto';
import { UpsertCpsGeneralObservationDto } from './dto/upsert-cps-general-observation.dto';
import { UpsertCpsDiagnosisDto } from './dto/upsert-cps-diagnosis.dto';
import { SelectMultipleFormsDto } from './dto/create-multiple-form-selection.dto';
import { UpsertHomeDto } from './dto/cps-home.dto';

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
    const userId = (req as any).user?.userId;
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
    const userId = (req as any).user?.userId;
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
    const userId = (req as any).user?.userId;
    return this.clinicalPsychologistService.assessments(
      userId,
      page,
      limit,
      search,
      status,
    );
  }

  // Form List By StudentId Exclude Speech Therapist
  @UseGuards(JwtAuthGuard)
  @Get('form-list/:studentId')
  @ApiOperation({
    summary: 'Form List By StudentId Exclude Speech Therapist',
  })
  async formList(@Req() req: any, @Param('studentId') studentId: string) {
    const userId = (req as any).user?.userId;
    return this.clinicalPsychologistService.formList(
      userId,
      studentId,
      // 1,
      req.user?.specializationId,
    );
  }

  @UseGuards(JwtAuthGuard)
  @Get('form/:studentId/:formId')
  async formByStudentId(
    @Req() req: any,
    @Param('studentId') studentId: string,
    @Param('formId') formId: string,
  ) {
    const userId = (req as any).user?.userId;
    return this.clinicalPsychologistService.formByStudentId(
      userId,
      +studentId,
      +formId,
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
  @Get('student/:studentId')
  async findByStudentId(@Param('studentId') studentId: number) {
    return this.clinicalPsychologistService.findByStudentId(studentId);
  }

  @UseGuards(JwtAuthGuard)
  @Get('recent-activity')
  async recentActivity(@Req() req: Request) {
    const userId = (req as any).user?.userId;
    return this.clinicalPsychologistService.recentActivity(userId);
  }

  @UseGuards(JwtAuthGuard)
  @Post('personal-birth-history')
  @ApiOperation({ summary: 'Upsert Perinatal Birth History' })
  @ApiBody({ type: UpsertCpsPerenatalBirthHistoryDto })
  @ApiResponse({ status: 200, description: 'Success' })
  async upsertPerenatal(
    @Body() dto: UpsertCpsPerenatalBirthHistoryDto,
    @Req() req: any,
  ) {
    const loginUserId = req.user.userId;

    return this.clinicalPsychologistService.upsertPerenatal(dto, loginUserId);
  }

  @UseGuards(JwtAuthGuard)
  @Post('neonatal-history')
  @ApiOperation({ summary: 'Upsert Neonatal History' })
  @ApiBody({ type: UpsertCpsNeonatalHistoryDto })
  @ApiResponse({ status: 200, description: 'Success' })
  async upsertNeonatal(
    @Body() dto: UpsertCpsNeonatalHistoryDto,
    @Req() req: any,
  ) {
    const loginUserId = req.user.userId;

    return this.clinicalPsychologistService.upsertNeonatal(dto, loginUserId);
  }

  @UseGuards(JwtAuthGuard)
  @Post('post-natal-history')
  @ApiOperation({ summary: 'Upsert Post Natal History' })
  @ApiBody({ type: UpsertCpsPostNatalHistoryDto })
  @ApiResponse({ status: 200, description: 'Success' })
  async upsertPostNatal(
    @Body() dto: UpsertCpsPostNatalHistoryDto,
    @Req() req: any,
  ) {
    const loginUserId = req.user.userId;

    return this.clinicalPsychologistService.upsertPostNatal(dto, loginUserId);
  }

  @UseGuards(JwtAuthGuard)
  @Post('gross-motor')
  @ApiOperation({ summary: 'Upsert Gross Motor Development' })
  @ApiBody({ type: UpsertCpsGrossMotorDto })
  @ApiResponse({ status: 200, description: 'Success' })
  async upsertGrossMotor(@Body() dto: UpsertCpsGrossMotorDto, @Req() req: any) {
    const loginUserId = req.user.userId;

    return this.clinicalPsychologistService.upsertGrossMotor(dto, loginUserId);
  }

  @UseGuards(JwtAuthGuard)
  @Post('fine-motor-cognition')
  @ApiOperation({ summary: 'Upsert Fine Motor & Cognition' })
  @ApiBody({ type: UpsertCpsFineMotorCognitionDto })
  @ApiResponse({ status: 200, description: 'Success' })
  async upsertFineMotorCognition(
    @Body() dto: UpsertCpsFineMotorCognitionDto,
    @Req() req: any,
  ) {
    const loginUserId = req.user.userId;

    return this.clinicalPsychologistService.upsertFineMotorCognition(
      dto,
      loginUserId,
    );
  }

  @UseGuards(JwtAuthGuard)
  @Post('language')
  @ApiOperation({ summary: 'Upsert Language Development' })
  @ApiBody({ type: UpsertCpsLanguageDto })
  @ApiResponse({ status: 200, description: 'Success' })
  async upsertLanguage(@Body() dto: UpsertCpsLanguageDto, @Req() req: any) {
    const loginUserId = req.user.userId;

    return this.clinicalPsychologistService.upsertLanguage(dto, loginUserId);
  }

  @UseGuards(JwtAuthGuard)
  @Post('social-development')
  @ApiOperation({ summary: 'Upsert Social Development' })
  @ApiBody({ type: UpsertCpsSocialDevelopmentDto })
  @ApiResponse({ status: 200, description: 'Success' })
  async upsertSocialDevelopment(
    @Body() dto: UpsertCpsSocialDevelopmentDto,
    @Req() req: any,
  ) {
    const loginUserId = req.user.userId;

    return this.clinicalPsychologistService.upsertSocialDevelopment(
      dto,
      loginUserId,
    );
  }

  @UseGuards(JwtAuthGuard)
  @Post('self-help')
  @ApiOperation({ summary: 'Upsert Self Help Skills' })
  @ApiBody({ type: UpsertCpsSelfHelpDto })
  @ApiResponse({ status: 200, description: 'Success' })
  async upsertSelfHelp(@Body() dto: UpsertCpsSelfHelpDto, @Req() req: any) {
    const loginUserId = req.user.userId;

    return this.clinicalPsychologistService.upsertSelfHelp(dto, loginUserId);
  }

  @UseGuards(JwtAuthGuard)
  @Post('medical-history')
  @ApiOperation({ summary: 'Upsert Medical History' })
  @ApiBody({ type: UpsertCpsMedicalHistoryDto })
  @ApiResponse({ status: 200, description: 'Success' })
  async upsertMedicalHistory(
    @Body() dto: UpsertCpsMedicalHistoryDto,
    @Req() req: any,
  ) {
    const loginUserId = req.user.userId;

    return this.clinicalPsychologistService.upsertMedicalHistory(
      dto,
      loginUserId,
    );
  }
  @UseGuards(JwtAuthGuard)
  @Post('family-history')
  @ApiOperation({ summary: 'Upsert Family History' })
  @ApiBody({ type: UpsertCpsFamilyHistoryDto })
  @ApiResponse({ status: 200, description: 'Success' })
  async upsertFamilyHistory(
    @Body() dto: UpsertCpsFamilyHistoryDto,
    @Req() req: any,
  ) {
    const loginUserId = req.user.userId;

    return this.clinicalPsychologistService.upsertFamilyHistory(
      dto,
      loginUserId,
    );
  }

  @UseGuards(JwtAuthGuard)
  @Post('mapping/student')
  @ApiOperation({ summary: 'Map Student to Therapist' })
  @ApiResponse({ status: 200, description: 'Success' })
  async mapStudent(@Body() body: MapStudentDto, @Req() req: any) {
    const { studentId, assignments } = body;

    const loginUserId = req.user.userId;
    const loginUserSpecializationId = req.user.specializationId;

    return this.clinicalPsychologistService.mapStudentToTherapists(
      studentId,
      assignments,
      loginUserId,
      loginUserSpecializationId,
    );
  }
  @UseGuards(JwtAuthGuard)
  @Post('social-environmental-history')
  @ApiOperation({ summary: 'Upsert Social & Environmental History' })
  @ApiBody({ type: UpsertCpsSocialEnvironmentalHistoryDto })
  @ApiResponse({ status: 200, description: 'Success' })
  async upsertSocialEnvironmentalHistory(
    @Body() dto: UpsertCpsSocialEnvironmentalHistoryDto,
    @Req() req: any,
  ) {
    const loginUserId = req.user.userId;

    return this.clinicalPsychologistService.upsertSocialEnvironmentalHistory(
      dto,
      loginUserId,
    );
  }

  @UseGuards(JwtAuthGuard)
  @Get('intervention')
  @ApiOperation({ summary: 'Get interventions for clinical psychologist' })
  @ApiResponse({ status: 200, description: 'List of interventions' })
  @ApiQuery({ name: 'page', required: false })
  @ApiQuery({ name: 'limit', required: false })
  @ApiQuery({ name: 'search', required: false })
  @ApiQuery({ name: 'status', required: false })
  async getInterventions(
    @Query('page') page = 1,
    @Query('limit') limit = 10,
    @Query('search') search?: string,
    @Query('status') status?: string,
    @Req() req?: any,
  ) {
    const userId = req.user.userId;
    return this.clinicalPsychologistService.getInterventions(
      Number(page),
      Number(limit),
      search,
      status,
      userId,
    );
  }

  @UseGuards(JwtAuthGuard)
  @Post('scholastic-history')
  @ApiOperation({ summary: 'Upsert Scholastic History' })
  @ApiBody({ type: UpsertCpsScholasticHistoryDto })
  @ApiResponse({ status: 200, description: 'Success' })
  async upsertScholasticHistory(
    @Body() dto: UpsertCpsScholasticHistoryDto,
    @Req() req: any,
  ) {
    const loginUserId = req.user.userId;

    return this.clinicalPsychologistService.upsertScholasticHistory(
      dto,
      loginUserId,
    );
  }

  @UseGuards(JwtAuthGuard)
  @Post('play-history')
  @ApiOperation({ summary: 'Upsert Play History' })
  @ApiBody({ type: UpsertCpsPlayHistoryDto })
  @ApiResponse({ status: 200, description: 'Success' })
  async upsertPlayHistory(
    @Body() dto: UpsertCpsPlayHistoryDto,
    @Req() req: any,
  ) {
    const loginUserId = req.user.userId;

    return this.clinicalPsychologistService.upsertPlayHistory(dto, loginUserId);
  }

  @UseGuards(JwtAuthGuard)
  @Post('general-observation')
  @ApiOperation({ summary: 'Upsert General Observation' })
  @ApiBody({ type: UpsertCpsGeneralObservationDto })
  @ApiResponse({ status: 200, description: 'Success' })
  async upsertGeneralObservation(
    @Body() dto: UpsertCpsGeneralObservationDto,
    @Req() req: any,
  ) {
    const loginUserId = req.user.userId;

    return this.clinicalPsychologistService.upsertGeneralObservation(
      dto,
      loginUserId,
    );
  }
  //Diagnosis
  @UseGuards(JwtAuthGuard)
  @Post('diagnosis')
  @ApiOperation({ summary: 'Upsert Diagnosis' })
  @ApiBody({ type: UpsertCpsDiagnosisDto })
  @UseInterceptors(
    FileInterceptor('file', {
      storage: diskStorage({
        destination: './uploads/psychometricReport',
        filename: (req: any, file, cb) => {
          const studentId = req.body.studentId || 'unknown';
          const userId = req.user?.userId || 'unknown';
          const name = file.originalname.replace(extname(file.originalname), '').replace(/\s+/g, '_');
          const ext = extname(file.originalname);
          cb(null, `${name}_${userId}_${studentId}${ext}`);
        },
      }),
      fileFilter: (req, file, cb) => {
        if (file.mimetype !== 'application/pdf') {
          return cb(new BadRequestException('Only PDF files are allowed'), false);
        }
        cb(null, true);
      },
    }),
  )
  @ApiResponse({ status: 200, description: 'Success' })
  async upsertDiagnosis(
    @Body() dto: UpsertCpsDiagnosisDto, 
    @Req() req: any,
    @UploadedFile() file?: Express.Multer.File,
  ) {
    const loginUserId = req.user.userId;

    if (file) {
      const basePath = process.env.BASE_PATH || 'http://127.0.0.1:3400/uploads/';
      dto.psychometricReport = `${basePath}uploads/psychometricReport/${file.filename}`;
    }
    
    if (dto.studentId) {
      dto.studentId = Number(dto.studentId);
    }

    return this.clinicalPsychologistService.upsertDiagnosis(dto, loginUserId);
  }

  //Diagnosis
  @UseGuards(JwtAuthGuard)
  @Post('home')
  @ApiOperation({ summary: 'Upsert Diagnosis' })
  @ApiBody({ type: UpsertHomeDto })
  @ApiResponse({ status: 200, description: 'Success' })
  async upsertHome(@Body() dto: UpsertHomeDto, @Req() req: any) {
    const loginUserId = req.user.userId;

    return this.clinicalPsychologistService.upsertHomeEnvironment(
      dto,
      loginUserId,
    );
  }

  @UseGuards(JwtAuthGuard)
  @Get('assign-list')
  @ApiQuery({ name: 'search', required: false })
  @ApiQuery({ name: 'role', required: false })
  async getSpecialistList(@Req() req, @Query('search') search?: string) {
    const userId = (req as any).user?.userId;

    return this.clinicalPsychologistService.getSpecialistList(userId, search);
  }

  // Form List For Speech Therapist Multiple Selection
  @UseGuards(JwtAuthGuard)
  @Get('form-list/therapist/:studentId')
  @ApiOperation({
    summary: 'Form List For Speech Therapist Multiple Selection',
  })
  async formListTherapist(
    @Req() req: any,
    @Param('studentId') studentId: string,
  ) {
    const userId = (req as any).user?.userId;
    return this.clinicalPsychologistService.formListTherapist(
      userId,
      +studentId,
      req.user?.specializationId,
    );
  }

  @UseGuards(JwtAuthGuard)
  @Post('form-select/therapist')
  @ApiOperation({
    summary: 'Upsert Speech Therapist Multiple Selection',
  })
  async selectFormsTherapist(
    @Req() req: any,
    @Body() body: SelectMultipleFormsDto,
  ) {
    const userId = req.user?.userId;

    return this.clinicalPsychologistService.selectMultipleForms(
      userId,
      body.studentId,
      body.formId,
    );
  }

  @UseGuards(JwtAuthGuard)
  @Get('selected-form-list/therapist/:studentId')
  @ApiOperation({
    summary: 'Selected Form Speech Therapist With Percentage',
  })
  async selectFormsListTherapist(
    @Req() req: any,
    @Param('studentId') studentId: string,
  ) {
    const userId = req.user?.userId;
    return this.clinicalPsychologistService.selectFormsListTherapist(
      userId,
      studentId,
    );
  }
}
