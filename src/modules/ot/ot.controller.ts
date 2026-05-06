import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  UseGuards,
  Req,
  Query,
} from '@nestjs/common';
import { OtService } from './ot.service';
import { CreateOtDto } from './dto/create-ot.dto';
import { UpdateOtDto } from './dto/update-ot.dto';
import { JwtAuthGuard } from '../auth/access-control/jwt-auth.guard';
import { ApiBody, ApiOperation, ApiQuery, ApiResponse } from '@nestjs/swagger';
import { UpsertOtChiefComplaintsObservationsDto } from './dto/upsert-ot-chief-complaints-observations.dto';
import { UpsertOtChiefComplaintDetailAnalysisDto } from './dto/upsert-ot-chief-complaint-detail-analysis.dto';
import { UpsertOtGrossMotorSkillsDto } from './dto/upsert-ot-gross-motor-skills.dto';
import { UpsertOtMuscleToneDto } from './dto/upsert-ot-muscle-tone.dto';
import { UpsertOtMuscleStrengthDto } from './dto/upsert-ot-muscle-strength.dto';
import { UpsertOtRomDto } from './dto/upsert-ot-rom.dto';
import { UpsertOtBalanceDto } from './dto/upsert-ot-balance.dto';
import { UpsertOtSpeedAgilityDto } from './dto/upsert-ot-speed-agility.dto';
import { UpsertOtEnduranceDto } from './dto/upsert-ot-endurance.dto';
import { UpsertOtReflexesDto } from './dto/upsert-ot-reflexes.dto';
import { UpsertOtFineMotorSkillsDto } from './dto/upsert-ot-fine-motor-skills.dto';
import { UpsertOtGraspDevelopmentDto } from './dto/upsert-ot-grasp-development.dto';
import { UpsertOtInHandManipulationDto } from './dto/upsert-ot-in-hand-manipulation.dto';
import { UpsertOtCoordinationDto } from './dto/upsert-ot-coordination.dto';
import { UpsertOtNonEquilibriumTestsDto } from './dto/upsert-ot-non-equilibrium-tests.dto';
import { UpsertOtEquilibriumTestsDto } from './dto/upsert-ot-equilibrium-tests.dto';
import { UpsertOtSensoryProcessingDto } from './dto/upsert-ot-sensory-processing.dto';
import { UpsertOtCognitivePerceptualSkillsDto } from './dto/upsert-ot-cognitive-perceptual-skills.dto';
import { UpsertOtCognitiveSkillsAssessmentChecklistDto } from './dto/upsert-ot-cognitive-skills-assessment-checklist.dto';
import { UpsertOtPerceptualSkillsAssessmentChecklistDto } from './dto/upsert-ot-perceptual-skills-assessment-checklist.dto';
import { UpsertOtCommunicationSkillsDto } from './entities/upsert-ot-communication-skills.dto';
import { UpsertOtEmotionalAwarenessExpressionDto } from './dto/upsert-ot-emotional-awareness-expression.dto';
import { UpsertOtSelfRegulationCopingDto } from './dto/upsert-ot-self-regulation-coping.dto';
import { UpsertOtBehaviorDto } from './dto/upsert-ot-behavior.dto';
import { UpsertOtSocialSkillsDto } from './dto/upsert-ot-social-skills.dto';
import { CreateStudentGoalDto } from './dto/create-student-goal.dto';
import { UpsertOtActivitiesOfDailyLivingDto } from './dto/upsert-ot-activities-of-daily-living.dto';
import { UpsertOtAssistiveDevicesDto } from './dto/upsert-ot-assistive-devices.dto';
import { UpsertOtClassroomBehaviourDto } from './dto/upsert-ot-classroom-behaviour.dto';
import { MarkAttendanceDto } from './dto/mark-attendance.dto';
import { UpsertOtPlaySkillsDto } from './dto/upsert-ot-play-skills.dto';
import { FormFinalSubmitDto } from './dto/form-final-submit.dto';
import { UpsertOtSensoryProcessingCommonDto } from './dto/Oot-sensory-processing-common.dto';

@Controller('ot')
export class OtController {
  @UseGuards(JwtAuthGuard)
  @Post('chief-complaints-observations')
  @ApiOperation({ summary: 'Upsert OT Chief Complaints & Observations' })
  @ApiBody({ type: UpsertOtChiefComplaintsObservationsDto })
  @ApiResponse({ status: 200, description: 'Success' })
  async upsertOtChiefComplaintsObservations(
    @Body() dto: UpsertOtChiefComplaintsObservationsDto,
    @Req() req: any,
  ) {
    const loginUserId = req.user.userId;

    return this.otService.upsertOtChiefComplaintsObservations(dto, loginUserId);
  }

  @UseGuards(JwtAuthGuard)
  @Post('chief-complaint-detail-analysis')
  @ApiOperation({ summary: 'Upsert OT Chief Complaint Detail Analysis' })
  @ApiBody({ type: UpsertOtChiefComplaintDetailAnalysisDto })
  @ApiResponse({ status: 200, description: 'Success' })
  async upsertOtChiefComplaintDetailAnalysis(
    @Body() dto: UpsertOtChiefComplaintDetailAnalysisDto,
    @Req() req: any,
  ) {
    const loginUserId = req.user.userId;

    return this.otService.upsertOtChiefComplaintDetailAnalysis(
      dto,
      loginUserId,
    );
  }

  @UseGuards(JwtAuthGuard)
  @Post('gross-motor-skills')
  @ApiOperation({ summary: 'Upsert OT Gross Motor Skills' })
  @ApiBody({ type: UpsertOtGrossMotorSkillsDto })
  @ApiResponse({ status: 200, description: 'Success' })
  async upsertOtGrossMotorSkills(
    @Body() dto: UpsertOtGrossMotorSkillsDto,
    @Req() req: any,
  ) {
    const loginUserId = req.user.userId;

    return this.otService.upsertOtGrossMotorSkills(dto, loginUserId);
  }

  @UseGuards(JwtAuthGuard)
  @Post('muscle-tone')
  @ApiOperation({ summary: 'Upsert OT Muscle Tone' })
  @ApiBody({ type: UpsertOtMuscleToneDto })
  @ApiResponse({ status: 200, description: 'Success' })
  async upsertOtMuscleTone(
    @Body() dto: UpsertOtMuscleToneDto,
    @Req() req: any,
  ) {
    const loginUserId = req.user.userId;

    return this.otService.upsertOtMuscleTone(dto, loginUserId);
  }

  @UseGuards(JwtAuthGuard)
  @Post('muscle-strength')
  @ApiOperation({ summary: 'Upsert OT Muscle Strength' })
  @ApiBody({ type: UpsertOtMuscleStrengthDto })
  @ApiResponse({ status: 200, description: 'Success' })
  async upsertOtMuscleStrength(
    @Body() dto: UpsertOtMuscleStrengthDto,
    @Req() req: any,
  ) {
    const loginUserId = req.user.userId;

    return this.otService.upsertOtMuscleStrength(dto, loginUserId);
  }

  @UseGuards(JwtAuthGuard)
  @Post('rom')
  @ApiOperation({ summary: 'Upsert OT ROM Assessment' })
  @ApiBody({ type: UpsertOtRomDto })
  @ApiResponse({ status: 200, description: 'Success' })
  async upsertOtRom(@Body() dto: UpsertOtRomDto, @Req() req: any) {
    const loginUserId = req.user.userId;

    return this.otService.upsertOtRom(dto, loginUserId);
  }

  @UseGuards(JwtAuthGuard)
  @Post('balance')
  @ApiOperation({ summary: 'Upsert OT Balance Assessment' })
  @ApiBody({ type: UpsertOtBalanceDto })
  @ApiResponse({ status: 200, description: 'Success' })
  async upsertOtBalance(@Body() dto: UpsertOtBalanceDto, @Req() req: any) {
    const loginUserId = req.user.userId;

    return this.otService.upsertOtBalance(dto, loginUserId);
  }
  // New endpoint for OT Speed & Agility
  @UseGuards(JwtAuthGuard)
  @Post('speed-agility')
  @ApiOperation({ summary: 'Upsert OT Speed & Agility' })
  @ApiBody({ type: UpsertOtSpeedAgilityDto })
  @ApiResponse({ status: 200, description: 'Success' })
  async upsertOtSpeedAgility(
    @Body() dto: UpsertOtSpeedAgilityDto,
    @Req() req: any,
  ) {
    const loginUserId = req.user.userId;

    return this.otService.upsertOtSpeedAgility(dto, loginUserId);
  }

  @UseGuards(JwtAuthGuard)
  @Post('endurance')
  @ApiOperation({ summary: 'Upsert OT Endurance' })
  @ApiBody({ type: UpsertOtEnduranceDto })
  @ApiResponse({ status: 200, description: 'Success' })
  async upsertOtEndurance(@Body() dto: UpsertOtEnduranceDto, @Req() req: any) {
    const loginUserId = req.user.userId;

    return this.otService.upsertOtEndurance(dto, loginUserId);
  }

  @UseGuards(JwtAuthGuard)
  @Post('reflexes')
  @ApiOperation({ summary: 'Upsert OT Reflexes' })
  @ApiBody({ type: UpsertOtReflexesDto })
  @ApiResponse({ status: 200, description: 'Success' })
  async upsertOtReflexes(@Body() dto: UpsertOtReflexesDto, @Req() req: any) {
    const loginUserId = req.user.userId;

    return this.otService.upsertOtReflexes(dto, loginUserId);
  }

  @UseGuards(JwtAuthGuard)
  @Post('fine-motor-skills')
  @ApiOperation({ summary: 'Upsert OT Fine Motor Skills' })
  @ApiBody({ type: UpsertOtFineMotorSkillsDto })
  @ApiResponse({ status: 200, description: 'Success' })
  async upsertOtFineMotorSkills(
    @Body() dto: UpsertOtFineMotorSkillsDto,
    @Req() req: any,
  ) {
    const loginUserId = req.user.userId;

    return this.otService.upsertOtFineMotorSkills(dto, loginUserId);
  }

  @UseGuards(JwtAuthGuard)
  @Post('grasp-development')
  @ApiOperation({ summary: 'Upsert OT Grasp Development' })
  @ApiBody({ type: UpsertOtGraspDevelopmentDto })
  @ApiResponse({ status: 200, description: 'Success' })
  async upsertOtGraspDevelopment(
    @Body() dto: UpsertOtGraspDevelopmentDto,
    @Req() req: any,
  ) {
    const loginUserId = req.user.userId;

    return this.otService.upsertOtGraspDevelopment(dto, loginUserId);
  }

  @UseGuards(JwtAuthGuard)
  @Post('in-hand-manipulation')
  @ApiOperation({ summary: 'Upsert OT In Hand Manipulation' })
  @ApiBody({ type: UpsertOtInHandManipulationDto })
  @ApiResponse({ status: 200, description: 'Success' })
  async upsertOtInHandManipulation(
    @Body() dto: UpsertOtInHandManipulationDto,
    @Req() req: any,
  ) {
    const loginUserId = req.user.userId;

    return this.otService.upsertOtInHandManipulation(dto, loginUserId);
  }

  @UseGuards(JwtAuthGuard)
  @Post('coordination')
  @ApiOperation({ summary: 'Upsert OT Coordination' })
  @ApiBody({ type: UpsertOtCoordinationDto })
  @ApiResponse({ status: 200, description: 'Success' })
  async upsertOtCoordination(
    @Body() dto: UpsertOtCoordinationDto,
    @Req() req: any,
  ) {
    const loginUserId = req.user.userId;

    return this.otService.upsertOtCoordination(dto, loginUserId);
  }

  @UseGuards(JwtAuthGuard)
  @Post('non-equilibrium-tests')
  @ApiOperation({ summary: 'Upsert OT Non Equilibrium Tests' })
  @ApiBody({ type: UpsertOtNonEquilibriumTestsDto })
  @ApiResponse({ status: 200, description: 'Success' })
  async upsertOtNonEquilibriumTests(
    @Body() dto: UpsertOtNonEquilibriumTestsDto,
    @Req() req: any,
  ) {
    const loginUserId = req.user.userId;

    return this.otService.upsertOtNonEquilibriumTests(dto, loginUserId);
  }

  @UseGuards(JwtAuthGuard)
  @Post('equilibrium-tests')
  @ApiOperation({ summary: 'Upsert OT Equilibrium Tests' })
  @ApiBody({ type: UpsertOtEquilibriumTestsDto })
  @ApiResponse({ status: 200, description: 'Success' })
  async upsertOtEquilibriumTests(
    @Body() dto: UpsertOtEquilibriumTestsDto,
    @Req() req: any,
  ) {
    const loginUserId = req.user.userId;

    return this.otService.upsertOtEquilibriumTests(dto, loginUserId);
  }

  @UseGuards(JwtAuthGuard)
  @Post('sensory-processing')
  @ApiOperation({ summary: 'Upsert OT Sensory Processing' })
  @ApiBody({ type: UpsertOtSensoryProcessingDto })
  @ApiResponse({ status: 200, description: 'Success' })
  async upsertOtSensoryProcessing(
    @Body() dto: UpsertOtSensoryProcessingDto,
    @Req() req: any,
  ) {
    const loginUserId = req.user.userId;

    return this.otService.upsertOtSensoryProcessing(dto, loginUserId);
  }

  @UseGuards(JwtAuthGuard)
  @Post('ot-cognitive-perceptual-skills')
  @ApiOperation({ summary: 'Upsert OT Cognitive & Perceptual Skills' })
  @ApiBody({ type: UpsertOtCognitivePerceptualSkillsDto })
  @ApiResponse({ status: 200, description: 'Success' })
  async upsertOtCognitivePerceptualSkills(
    @Body() dto: UpsertOtCognitivePerceptualSkillsDto,
    @Req() req: any,
  ) {
    const loginUserId = req.user.userId;

    return this.otService.upsertOtCognitivePerceptualSkills(dto, loginUserId);
  }

  // New endpoint for OT Cognitive Skills Assessment Checklist
  @UseGuards(JwtAuthGuard)
  @Post('cognitive-skills-assessment-checklist')
  @ApiOperation({ summary: 'Upsert OT Cognitive Skills Assessment Checklist' })
  @ApiBody({ type: UpsertOtCognitiveSkillsAssessmentChecklistDto })
  @ApiResponse({ status: 200, description: 'Success' })
  async upsertOtCognitiveSkillsAssessmentChecklist(
    @Body() dto: UpsertOtCognitiveSkillsAssessmentChecklistDto,
    @Req() req: any,
  ) {
    const loginUserId = req.user.userId;

    return this.otService.upsertOtCognitiveSkillsAssessmentChecklist(
      dto,
      loginUserId,
    );
  }

  @UseGuards(JwtAuthGuard)
  @Post('perceptual-skills-assessment-checklist')
  @ApiOperation({ summary: 'Upsert OT Perceptual Skills Assessment Checklist' })
  @ApiBody({ type: UpsertOtPerceptualSkillsAssessmentChecklistDto })
  @ApiResponse({ status: 200, description: 'Success' })
  async upsertOtPerceptualSkillsAssessmentChecklist(
    @Body() dto: UpsertOtPerceptualSkillsAssessmentChecklistDto,
    @Req() req: any,
  ) {
    const loginUserId = req.user.userId;

    return this.otService.upsertOtPerceptualSkillsAssessmentChecklist(
      dto,
      loginUserId,
    );
  }

  @UseGuards(JwtAuthGuard)
  @Post('communication-skills')
  @ApiOperation({ summary: 'Upsert OT Communication Skills' })
  @ApiBody({ type: UpsertOtCommunicationSkillsDto })
  @ApiResponse({ status: 200, description: 'Success' })
  async upsertOtCommunicationSkills(
    @Body() dto: UpsertOtCommunicationSkillsDto,
    @Req() req: any,
  ) {
    const loginUserId = req.user.userId;

    return this.otService.upsertOtCommunicationSkills(dto, loginUserId);
  }

  @UseGuards(JwtAuthGuard)
  @Post('emotional-awareness-expression')
  @ApiOperation({ summary: 'Upsert OT Emotional Awareness & Expression' })
  @ApiBody({ type: UpsertOtEmotionalAwarenessExpressionDto })
  @ApiResponse({ status: 200, description: 'Success' })
  async upsertOtEmotionalAwarenessExpression(
    @Body() dto: UpsertOtEmotionalAwarenessExpressionDto,
    @Req() req: any,
  ) {
    const loginUserId = req.user.userId;

    return this.otService.upsertOtEmotionalAwarenessExpression(
      dto,
      loginUserId,
    );
  }

  @UseGuards(JwtAuthGuard)
  @Post('self-regulation-coping')
  @ApiOperation({ summary: 'Upsert OT Self Regulation & Coping' })
  @ApiBody({ type: UpsertOtSelfRegulationCopingDto })
  @ApiResponse({ status: 200, description: 'Success' })
  async upsertOtSelfRegulationCoping(
    @Body() dto: UpsertOtSelfRegulationCopingDto,
    @Req() req: any,
  ) {
    const loginUserId = req.user.userId;

    return this.otService.upsertOtSelfRegulationCoping(dto, loginUserId);
  }

  @UseGuards(JwtAuthGuard)
  @Post('behavior')
  @ApiOperation({ summary: 'Upsert OT Behavior' })
  @ApiBody({ type: UpsertOtBehaviorDto })
  @ApiResponse({ status: 200, description: 'Success' })
  async upsertOtBehavior(@Body() dto: UpsertOtBehaviorDto, @Req() req: any) {
    const loginUserId = req.user.userId;

    return this.otService.upsertOtBehavior(dto, loginUserId);
  }

  @UseGuards(JwtAuthGuard)
  @Post('social-skills')
  @ApiOperation({ summary: 'Upsert OT Social Skills' })
  @ApiBody({ type: UpsertOtSocialSkillsDto })
  @ApiResponse({ status: 200, description: 'Success' })
  async upsertOtSocialSkills(
    @Body() dto: UpsertOtSocialSkillsDto,
    @Req() req: any,
  ) {
    const loginUserId = req.user.userId;

    return this.otService.upsertOtSocialSkills(dto, loginUserId);
  }

  constructor(private readonly otService: OtService) {}

  @UseGuards(JwtAuthGuard)
  @Get('stats')
  async dashboardStats(@Req() request: any) {
    const userId = +request?.user?.userId;
    const specializationId = +request?.user?.specializationId;
    return this.otService.dashboardStats(userId, specializationId);
  }

  @UseGuards(JwtAuthGuard)
  @Get('students')
  async getOtStudents(@Req() request: any) {
    const userId = +request?.user?.userId;
    const userSpecializationId = +request?.user?.specializationId;
    return this.otService.getOtStudents(userId, userSpecializationId);
  }
  //v
  @UseGuards(JwtAuthGuard)
  @Get('students-assessment-list')
  @ApiQuery({ name: 'page', required: false })
  @ApiQuery({ name: 'limit', required: false })
  @ApiQuery({ name: 'search', required: false })
  @ApiQuery({ name: 'status', required: false })
  async getOtStudentsList(
    @Req() request: any,
    @Query('page') page = 1,
    @Query('limit') limit = 10,
    @Query('search') search?: string,
    @Query('status') status?: string,
  ) {
    const userId = +request?.user?.userId;
    const userSpecializationId = +request?.user?.specializationId;
    return this.otService.getOtStudentsAssessmentList(
      userId,
      userSpecializationId,
      Number(page),
      Number(limit),
      search,
      status,
    );
  }

  @UseGuards(JwtAuthGuard)
  @Get('upcoming-session')
  @ApiQuery({ name: 'page', required: false, default: 1 })
  @ApiQuery({ name: 'limit', required: false, default: 10 })
  @ApiQuery({ name: 'sessionType', required: false, default: 0 })
  async upcomingSession(
    @Req() req: Request,
    @Query('page') page = 1,
    @Query('limit') limit = 10,
    @Query('sessionType') sessionType = 0,
  ) {
    const userId = (req as any).user?.userId;
    const userSpecializationId = (req as any).user?.specializationId;
    return this.otService.upcomingSession(
      +userId,
      +userSpecializationId,
      page,
      limit,
      sessionType,
    );
  }

  @UseGuards(JwtAuthGuard)
  @Get('students-goal-list')
  @ApiQuery({ name: 'page', required: false })
  @ApiQuery({ name: 'limit', required: false })
  @ApiQuery({ name: 'search', required: false })
  @ApiQuery({ name: 'status', required: false })
  async getOtStudentsGoalList(
    @Req() request: any,
    @Query('page') page = 1,
    @Query('limit') limit = 10,
    @Query('search') search?: string,
    @Query('status') status?: string,
  ) {
    const userId = +request?.user?.userId;
    const userSpecializationId = +request?.user?.specializationId;
    return this.otService.getOtStudentsGoalList(
      userId,
      userSpecializationId,
      Number(page),
      Number(limit),
      search,
      status,
    );
  }

  @UseGuards(JwtAuthGuard)
  @Get('get-level-data')
  async getLevelData(@Req() request: any) {
    return this.otService.getLevelData();
  }

  @UseGuards(JwtAuthGuard)
  @Get('get-duration-data')
  async getDurationData(@Req() request: any) {
    return this.otService.getDurationData();
  }

  @UseGuards(JwtAuthGuard)
  @Post('create-goal')
  @ApiOperation({ summary: 'Create Goal of student' })
  @ApiBody({ type: CreateStudentGoalDto })
  @ApiResponse({ status: 200, description: 'Success' })
  async createStudentGoal(@Body() dto: CreateStudentGoalDto, @Req() req: any) {
    const userId = +req.user.userId;
    return this.otService.createStudentGoal(dto, userId);
  }

  // Add more endpoints as needed
  @UseGuards(JwtAuthGuard)
  @Post('activities-of-daily-living')
  async upsertOtActivitiesOfDailyLiving(
    @Body() dto: UpsertOtActivitiesOfDailyLivingDto,
    @Req() req: any,
  ) {
    return this.otService.upsertOtActivitiesOfDailyLiving(dto, req.user.userId);
  }

  @UseGuards(JwtAuthGuard)
  @Post('assistive-devices')
  async upsertOtAssistiveDevices(
    @Body() dto: UpsertOtAssistiveDevicesDto,
    @Req() req: any,
  ) {
    return this.otService.upsertOtAssistiveDevices(dto, req.user.userId);
  }
  // New endpoint for OT Classroom Behaviour
  @UseGuards(JwtAuthGuard)
  @Post('classroom-behaviour')
  async upsert(@Body() dto: UpsertOtClassroomBehaviourDto, @Req() req: any) {
    return this.otService.upsertOtClassroomBehaviour(dto, req.user.userId);
  }

  // Mark attendance OT
  @UseGuards(JwtAuthGuard)
  @Post('mark-attendance')
  async markStudentAttendance(@Body() dto: MarkAttendanceDto, @Req() req: any) {
    return this.otService.markStudentAttendance(dto, +req.user.userId);
  }

  // Get attendance OT
  @UseGuards(JwtAuthGuard)
  @Get('get-attendance-details/:slotBookingid')
  async getAttendanceDetails(
    @Param('slotBookingid') slotBookingid: number,
    @Req() req: any,
  ) {
    return this.otService.getAttendanceDetails(
      +slotBookingid,
      +req.user.userId,
    );
  }

  @UseGuards(JwtAuthGuard)
  @Post('play-skills')
  async upsertplayskills(@Body() dto: UpsertOtPlaySkillsDto, @Req() req: any) {
    return this.otService.upsertplayskills(dto, req.user.userId);
  }

  // Final Submit For OT/Special Educator/Speech Therapist
  @UseGuards(JwtAuthGuard)
  @Post('final-submit')
  @ApiOperation({
    summary: 'Final Submit For OT/Special Educator/Speech Therapist',
  })
  @ApiBody({ type: FormFinalSubmitDto })
  @ApiResponse({ status: 200, description: 'Success' })
  async finalSubmit(@Body() dto: FormFinalSubmitDto, @Req() req: any) {
    return this.otService.finalSubmit(dto, req.user.userId);
  }

  @UseGuards(JwtAuthGuard)
  @Post('auditory-processing')
  @ApiOperation({ summary: 'Upsert OT Auditory Processing' })
  @ApiBody({ type: UpsertOtSensoryProcessingCommonDto })
  @ApiResponse({ status: 200, description: 'Success' })
  async auditoryProcessing(
    @Body() dto: UpsertOtSensoryProcessingCommonDto,
    @Req() req: any,
  ) {
    const loginUserId = req.user.userId;
    return this.otService.auditoryProcessing(dto, loginUserId);
  }

  @UseGuards(JwtAuthGuard)
  @Post('visual-processing')
  @ApiOperation({ summary: 'Upsert OT Visual Processing' })
  @ApiBody({ type: UpsertOtSensoryProcessingCommonDto })
  @ApiResponse({ status: 200, description: 'Success' })
  async visualProcessing(
    @Body() dto: UpsertOtSensoryProcessingCommonDto,
    @Req() req: any,
  ) {
    const loginUserId = req.user.userId;
    return this.otService.visualProcessing(dto, loginUserId);
  }

  @UseGuards(JwtAuthGuard)
  @Post('vestibular-processing')
  @ApiOperation({ summary: 'Upsert OT Vestibular Processing' })
  @ApiBody({ type: UpsertOtSensoryProcessingCommonDto })
  @ApiResponse({ status: 200, description: 'Success' })
  async vestibularProcessing(
    @Body() dto: UpsertOtSensoryProcessingCommonDto,
    @Req() req: any,
  ) {
    const loginUserId = req.user.userId;
    return this.otService.vestibularProcessing(dto, loginUserId);
  }

  @UseGuards(JwtAuthGuard)
  @Post('touch-processing')
  @ApiOperation({ summary: 'Upsert OT Touch Processing' })
  @ApiBody({ type: UpsertOtSensoryProcessingCommonDto })
  @ApiResponse({ status: 200, description: 'Success' })
  async touchProcessing(
    @Body() dto: UpsertOtSensoryProcessingCommonDto,
    @Req() req: any,
  ) {
    const loginUserId = req.user.userId;
    return this.otService.touchProcessing(dto, loginUserId);
  }

  @UseGuards(JwtAuthGuard)
  @Post('multisensory-processing')
  @ApiOperation({ summary: 'Upsert OT Multisensory Processing' })
  @ApiBody({ type: UpsertOtSensoryProcessingCommonDto })
  @ApiResponse({ status: 200, description: 'Success' })
  async multisensoryProcessing(
    @Body() dto: UpsertOtSensoryProcessingCommonDto,
    @Req() req: any,
  ) {
    const loginUserId = req.user.userId;
    return this.otService.multisensoryProcessing(dto, loginUserId);
  }

  @UseGuards(JwtAuthGuard)
  @Post('oral-sensory-processing')
  @ApiOperation({ summary: 'Upsert OT Oral Sensory Processing' })
  @ApiBody({ type: UpsertOtSensoryProcessingCommonDto })
  @ApiResponse({ status: 200, description: 'Success' })
  async oralSensoryProcessing(
    @Body() dto: UpsertOtSensoryProcessingCommonDto,
    @Req() req: any,
  ) {
    const loginUserId = req.user.userId;
    return this.otService.oralSensoryProcessing(dto, loginUserId);
  }

  @UseGuards(JwtAuthGuard)
  @Post('endurance-tone-processing')
  @ApiOperation({ summary: 'Upsert OT Endurance Tone Processing' })
  @ApiBody({ type: UpsertOtSensoryProcessingCommonDto })
  @ApiResponse({ status: 200, description: 'Success' })
  async enduranceToneProcessing(
    @Body() dto: UpsertOtSensoryProcessingCommonDto,
    @Req() req: any,
  ) {
    const loginUserId = req.user.userId;
    return this.otService.enduranceToneProcessing(dto, loginUserId);
  }

  @UseGuards(JwtAuthGuard)
  @Post('modulation-body-position')
  @ApiOperation({ summary: 'Upsert OT Modulation (Body Position)' })
  @ApiBody({ type: UpsertOtSensoryProcessingCommonDto })
  @ApiResponse({ status: 200, description: 'Success' })
  async modulationBodyPosition(
    @Body() dto: UpsertOtSensoryProcessingCommonDto,
    @Req() req: any,
  ) {
    const loginUserId = req.user.userId;
    return this.otService.modulationBodyPosition(dto, loginUserId);
  }

  @UseGuards(JwtAuthGuard)
  @Post('modulation-movement-activity')
  @ApiOperation({ summary: 'Upsert OT Modulation (Movement Activity)' })
  @ApiBody({ type: UpsertOtSensoryProcessingCommonDto })
  @ApiResponse({ status: 200, description: 'Success' })
  async modulationMovementActivity(
    @Body() dto: UpsertOtSensoryProcessingCommonDto,
    @Req() req: any,
  ) {
    const loginUserId = req.user.userId;
    return this.otService.modulationMovementActivity(dto, loginUserId);
  }

  @UseGuards(JwtAuthGuard)
  @Post('modulation-sensory-emotional')
  @ApiOperation({ summary: 'Upsert OT Modulation (Sensory Emotional)' })
  @ApiBody({ type: UpsertOtSensoryProcessingCommonDto })
  @ApiResponse({ status: 200, description: 'Success' })
  async modulationSensoryEmotional(
    @Body() dto: UpsertOtSensoryProcessingCommonDto,
    @Req() req: any,
  ) {
    const loginUserId = req.user.userId;
    return this.otService.modulationSensoryEmotional(dto, loginUserId);
  }

  @UseGuards(JwtAuthGuard)
  @Post('modulation-visual-emotional')
  @ApiOperation({ summary: 'Upsert OT Modulation (Visual Emotional)' })
  @ApiBody({ type: UpsertOtSensoryProcessingCommonDto })
  @ApiResponse({ status: 200, description: 'Success' })
  async modulationVisualEmotional(
    @Body() dto: UpsertOtSensoryProcessingCommonDto,
    @Req() req: any,
  ) {
    const loginUserId = req.user.userId;
    return this.otService.modulationVisualEmotional(dto, loginUserId);
  }

  @UseGuards(JwtAuthGuard)
  @Post('emotional-sensory-responses')
  @ApiOperation({ summary: 'Upsert OT Emotional Sensory Responses' })
  @ApiBody({ type: UpsertOtSensoryProcessingCommonDto })
  @ApiResponse({ status: 200, description: 'Success' })
  async emotionalSensoryResponses(
    @Body() dto: UpsertOtSensoryProcessingCommonDto,
    @Req() req: any,
  ) {
    const loginUserId = req.user.userId;
    return this.otService.emotionalSensoryResponses(dto, loginUserId);
  }

  @UseGuards(JwtAuthGuard)
  @Post('behavioral-outcomes-sensory')
  @ApiOperation({ summary: 'Upsert OT Behavioral Outcomes' })
  @ApiBody({ type: UpsertOtSensoryProcessingCommonDto })
  @ApiResponse({ status: 200, description: 'Success' })
  async behavioralOutcomes(
    @Body() dto: UpsertOtSensoryProcessingCommonDto,
    @Req() req: any,
  ) {
    const loginUserId = req.user.userId;
    return this.otService.behavioralOutcomes(dto, loginUserId);
  }

  @UseGuards(JwtAuthGuard)
  @Post('behavioral-outcomes-emotional')
  @ApiOperation({ summary: 'Upsert OT Behavioral Outcomes' })
  @ApiBody({ type: UpsertOtSensoryProcessingCommonDto })
  @ApiResponse({ status: 200, description: 'Success' })
  async behavioralOutcomesEmotionals(
    @Body() dto: UpsertOtSensoryProcessingCommonDto,
    @Req() req: any,
  ) {
    const loginUserId = req.user.userId;
    return this.otService.behavioralOutcomesEmotionals(dto, loginUserId);
  }
}
