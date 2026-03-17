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
} from '@nestjs/common';
import { SpeechTherapistService } from './speech-therapist.service';
import { JwtAuthGuard } from '../auth/guards/auth-roles.guard';
import { ApiBody, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { UpsertGslBehavioralObservationDto } from './dto/upsert-gsl-behavioral-observation.dto';
import { UpsertGslCommunicationProfileDto } from './dto/upsert-gsl-communication-profile.dto';
import { UpsertGslAttentionImpulseControlActivityLevelDto } from './dto/upsert-gsl-attention-impulse-control-activity-level.dto';
import { UpsertGslSpeechVoiceOroMotorProfileDto } from './dto/upsert-gsl-speech-voice-oro-motor-profile.dto';
import { UpsertGslSensoryProfileObservedDto } from './dto/upsert-gsl-sensory-profile-observed.dto';
import { UpsertGslFormalToolUsedDto } from './dto/upsert-gsl-formal-tool-used.dto';
import { UpsertGslDiagnosticFormulationDto } from './dto/upsert-gsl-diagnostic-formulation.dto';
import { UpsertGslProvisionalDiagnosisDto } from './dto/upsert-gsl-provisional-diagnosis.dto';
import { UpsertGslRecommendationsDto } from './dto/upsert-gsl-recommendations.dto';
import { UpsertCpCerebralPalsyHistoryDto } from './dto/upsert-cp-cerebral-palsy-history.dto';
import { UpsertClpCleftLipPalateHistoryDto } from './dto/upsert-clp-cleft-lip-palate-history.dto';
import { UpsertClpDevelopmentalMilestonesDto } from './dto/upsert-clp-developmental-milestones.dto';
import { UpsertClpCommunicationProfileClpDto } from './dto/upsert-clp-communication-profile.dto';
import { UpsertClpSpeechArticulationDto } from './dto/upsert-clp-speech-articulation.dto';
import { UpsertClpResonanceVoiceDto } from './dto/upsert-clp-resonance-voice.dto';
import { UpsertClpOralPeripheralMechanismExamDto } from './dto/upsert-clp-oral-peripheral-mechanism-exam.dto';
import { UpsertClpFormalInformalToolsUsedDto } from './dto/upsert-clp-formal-informal-tools-used.dto';
import { UpsertClpDiagnosticImpressionDto } from './dto/upsert-clp-diagnostic-impression.dto';
import { UpsertClpRecommendationsDto } from './dto/upsert-clp-recommendations.dto';
import { UpsertCpCommunicationProfileDto } from './dto/upsert-cp-communication-profile.dto';
import { UpsertCpSpeechMotorAssessmentDto } from './dto/upsert-cp-speech-motor-assessment.dto';
import { UpsertCpOralPeripheralMechanismDto } from './dto/upsert-cp-oral-peripheral-mechanism.dto';
import { UpsertCpAacAlternateModesDto } from './dto/upsert-cp-aac-alternate-modes.dto';
import { UpsertCpFormalInformalToolUsedDto } from './dto/upsert-cp-formal-informal-tool-used.dto';
import { UpsertCpDiagnosticImpressionDto } from './dto/upsert-cp-diagnostic-impression.dto';
import { UpsertCpProvisionalDiagnosisDto } from './dto/upsert-cp-provisional-diagnosis.dto';
import { UpsertCpRecommendationsDto } from './dto/upsert-cp-recommendations.dto';
import { UpsertFlcCaseHistoryDto } from './dto/upsert-flc-case-history.dto';
import { UpsertFlcObservationalFindingsDto } from './dto/upsert-flc-observational-findings.dto';
import { UpsertFlcCharacteristicsDto } from './dto/upsert-flc-characteristics.dto';
import { UpsertFlcAssociatedSecondaryBehaviorsDto } from './dto/upsert-flc-associated-secondary-behaviors.dto';
import { UpsertFlcImpactFunctionalCommunicationDto } from './dto/upsert-flc-impact-functional-communication.dto';
import { UpsertFlcFormalInformalAssessmentsUsedDto } from './dto/upsert-flc-formal-informal-assessments-used.dto';
import { UpsertFlcSeverityRatingDto } from './dto/upsert-flc-severity-rating.dto';
import { UpsertFlcClinicalImpressionDto } from './dto/upsert.flc-clinical-impression.dto';
import { UpsertFlcRecommendationsDto } from './dto/upsert-flc-recommendations.dto';

@Controller('speech-therapist')
export class SpeechTherapistController {
  constructor(
    private readonly speechTherapistService: SpeechTherapistService,
  ) {}

  @UseGuards(JwtAuthGuard)
  @Post('behavioral-observation')
  @ApiOperation({ summary: 'Upsert Behavioral Observation' })
  @ApiBody({ type: UpsertGslBehavioralObservationDto })
  @ApiResponse({ status: 200, description: 'Success' })
  async upsertBehavioralObservation(
    @Body() dto: UpsertGslBehavioralObservationDto,
    @Req() req: any,
  ) {
    const loginUserId = req.user.userId;

    return this.speechTherapistService.upsertGslBehavioralObservation(
      dto,
      loginUserId,
    );
  }

  @UseGuards(JwtAuthGuard)
  @Post('communication-profile')
  @ApiOperation({ summary: 'Upsert Communication Profile' })
  @ApiBody({ type: UpsertGslCommunicationProfileDto })
  @ApiResponse({ status: 200, description: 'Success' })
  async upsertCommunicationProfile(
    @Body() dto: UpsertGslCommunicationProfileDto,
    @Req() req: any,
  ) {
    const loginUserId = req.user.userId;

    return this.speechTherapistService.upsertGslCommunicationProfile(
      dto,
      loginUserId,
    );
  }
  @UseGuards(JwtAuthGuard)
  @Post('attention-impulse-control-activity-level')
  @ApiOperation({
    summary: 'Upsert Attention Impulse Control & Activity Level',
  })
  @ApiBody({ type: UpsertGslAttentionImpulseControlActivityLevelDto })
  @ApiResponse({ status: 200, description: 'Success' })
  async upsertAttentionImpulseControlActivityLevel(
    @Body() dto: UpsertGslAttentionImpulseControlActivityLevelDto,
    @Req() req: any,
  ) {
    const loginUserId = req.user.userId;

    return this.speechTherapistService.upsertAttentionImpulseControlActivityLevel(
      dto,
      loginUserId,
    );
  }

  @UseGuards(JwtAuthGuard)
  @Post('speech-voice-oro-motor-profile')
  @ApiOperation({ summary: 'Upsert Speech Voice Oro Motor Profile' })
  @ApiBody({ type: UpsertGslSpeechVoiceOroMotorProfileDto })
  @ApiResponse({ status: 200, description: 'Success' })
  async upsertSpeechVoiceOroMotorProfile(
    @Body() dto: UpsertGslSpeechVoiceOroMotorProfileDto,
    @Req() req: any,
  ) {
    const loginUserId = req.user.userId;

    return this.speechTherapistService.upsertSpeechVoiceOroMotorProfile(
      dto,
      loginUserId,
    );
  }

  @UseGuards(JwtAuthGuard)
  @Post('sensory-profile-observed')
  @ApiOperation({ summary: 'Upsert Sensory Profile Observed' })
  @ApiBody({ type: UpsertGslSensoryProfileObservedDto })
  @ApiResponse({ status: 200, description: 'Success' })
  async upsertSensoryProfileObserved(
    @Body() dto: UpsertGslSensoryProfileObservedDto,
    @Req() req: any,
  ) {
    const loginUserId = req.user.userId;

    return this.speechTherapistService.upsertSensoryProfileObserved(
      dto,
      loginUserId,
    );
  }

  @UseGuards(JwtAuthGuard)
  @Post('formal-tool-used')
  @ApiOperation({ summary: 'Upsert Formal Tool Used' })
  @ApiBody({ type: UpsertGslFormalToolUsedDto })
  @ApiResponse({ status: 200, description: 'Success' })
  async upsertFormalToolUsed(
    @Body() dto: UpsertGslFormalToolUsedDto,
    @Req() req: any,
  ) {
    const loginUserId = req.user.userId;

    return this.speechTherapistService.upsertFormalToolUsed(dto, loginUserId);
  }

  @UseGuards(JwtAuthGuard)
  @Post('diagnostic-formulation')
  @ApiOperation({ summary: 'Upsert Diagnostic Formulation' })
  @ApiBody({ type: UpsertGslDiagnosticFormulationDto })
  @ApiResponse({ status: 200, description: 'Success' })
  async upsertDiagnosticFormulation(
    @Body() dto: UpsertGslDiagnosticFormulationDto,
    @Req() req: any,
  ) {
    const loginUserId = req.user.userId;

    return this.speechTherapistService.upsertDiagnosticFormulation(
      dto,
      loginUserId,
    );
  }

  @UseGuards(JwtAuthGuard)
  @Post('provisional-diagnosis')
  @ApiOperation({ summary: 'Upsert Provisional Diagnosis' })
  @ApiBody({ type: UpsertGslProvisionalDiagnosisDto })
  @ApiResponse({ status: 200, description: 'Success' })
  async upsertProvisionalDiagnosis(
    @Body() dto: UpsertGslProvisionalDiagnosisDto,
    @Req() req: any,
  ) {
    const loginUserId = req.user.userId;

    return this.speechTherapistService.upsertProvisionalDiagnosis(
      dto,
      loginUserId,
    );
  }

  @UseGuards(JwtAuthGuard)
  @Post('recommendations')
  @ApiOperation({ summary: 'Upsert Recommendations' })
  @ApiBody({ type: UpsertGslRecommendationsDto })
  @ApiResponse({ status: 200, description: 'Success' })
  async upsertRecommendations(
    @Body() dto: UpsertGslRecommendationsDto,
    @Req() req: any,
  ) {
    const loginUserId = req.user.userId;

    return this.speechTherapistService.upsertRecommendations(dto, loginUserId);
  }

  @UseGuards(JwtAuthGuard)
  @Post('clp-cleft-lip-palate-history')
  @ApiOperation({ summary: 'Upsert CLP Cleft Lip Palate History' })
  @ApiBody({ type: UpsertClpCleftLipPalateHistoryDto })
  @ApiResponse({ status: 200, description: 'Success' })
  async upsertClpCleftLipPalateHistory(
    @Body() dto: UpsertClpCleftLipPalateHistoryDto,
    @Req() req: any,
  ) {
    const loginUserId = req.user.userId;

    return this.speechTherapistService.upsertClpCleftLipPalateHistory(
      dto,
      loginUserId,
    );
  }

  @UseGuards(JwtAuthGuard)
  @Post('clp-developmental-milestones')
  @ApiOperation({ summary: 'Upsert CLP Developmental Milestones' })
  @ApiBody({ type: UpsertClpDevelopmentalMilestonesDto })
  @ApiResponse({ status: 200, description: 'Success' })
  async upsertClpDevelopmentalMilestones(
    @Body() dto: UpsertClpDevelopmentalMilestonesDto,
    @Req() req: any,
  ) {
    const loginUserId = req.user.userId;

    return this.speechTherapistService.upsertClpDevelopmentalMilestones(
      dto,
      loginUserId,
    );
  }

  @UseGuards(JwtAuthGuard)
  @Post('clp-communication-profile')
  @ApiOperation({ summary: 'Upsert CLP Communication Profile' })
  @ApiBody({ type: UpsertClpCommunicationProfileClpDto })
  @ApiResponse({ status: 200, description: 'Success' })
  async upsertClpCommunicationProfile(
    @Body() dto: UpsertClpCommunicationProfileClpDto,
    @Req() req: any,
  ) {
    const loginUserId = req.user.userId;

    return this.speechTherapistService.upsertClpCommunicationProfile(
      dto,
      loginUserId,
    );
  }

  @UseGuards(JwtAuthGuard)
  @Post('clp-speech-articulation')
  @ApiOperation({ summary: 'Upsert CLP Speech Articulation' })
  @ApiBody({ type: UpsertClpSpeechArticulationDto })
  @ApiResponse({ status: 200, description: 'Success' })
  async upsertClpSpeechArticulation(
    @Body() dto: UpsertClpSpeechArticulationDto,
    @Req() req: any,
  ) {
    const loginUserId = req.user.userId;

    return this.speechTherapistService.upsertClpSpeechArticulation(
      dto,
      loginUserId,
    );
  }

  @UseGuards(JwtAuthGuard)
  @Post('clp-resonance-voice')
  @ApiOperation({ summary: 'Upsert CLP Resonance Voice' })
  @ApiBody({ type: UpsertClpResonanceVoiceDto })
  @ApiResponse({ status: 200, description: 'Success' })
  async upsertClpResonanceVoice(
    @Body() dto: UpsertClpResonanceVoiceDto,
    @Req() req: any,
  ) {
    const loginUserId = req.user.userId;

    return this.speechTherapistService.upsertClpResonanceVoice(
      dto,
      loginUserId,
    );
  }

  @UseGuards(JwtAuthGuard)
  @Post('clp-oral-peripheral-mechanism-exam')
  @ApiOperation({ summary: 'Upsert CLP Oral Peripheral Mechanism Exam' })
  @ApiBody({ type: UpsertClpOralPeripheralMechanismExamDto })
  @ApiResponse({ status: 200, description: 'Success' })
  async upsertClpOralPeripheralMechanismExam(
    @Body() dto: UpsertClpOralPeripheralMechanismExamDto,
    @Req() req: any,
  ) {
    const loginUserId = req.user.userId;

    return this.speechTherapistService.upsertClpOralPeripheralMechanismExam(
      dto,
      loginUserId,
    );
  }

  @UseGuards(JwtAuthGuard)
  @Post('clp-formal-informal-tools-used')
  @ApiOperation({ summary: 'Upsert CLP Formal Informal Tools Used' })
  @ApiBody({ type: UpsertClpFormalInformalToolsUsedDto })
  @ApiResponse({ status: 200, description: 'Success' })
  async upsertClpFormalInformalToolsUsed(
    @Body() dto: UpsertClpFormalInformalToolsUsedDto,
    @Req() req: any,
  ) {
    const loginUserId = req.user.userId;

    return this.speechTherapistService.upsertClpFormalInformalToolsUsed(
      dto,
      loginUserId,
    );
  }

  @UseGuards(JwtAuthGuard)
  @Post('clp-diagnostic-impression')
  @ApiOperation({ summary: 'Upsert CLP Diagnostic Impression' })
  @ApiBody({ type: UpsertClpDiagnosticImpressionDto })
  @ApiResponse({ status: 200, description: 'Success' })
  async upsertClpDiagnosticImpression(
    @Body() dto: UpsertClpDiagnosticImpressionDto,
    @Req() req: any,
  ) {
    const loginUserId = req.user.userId;

    return this.speechTherapistService.upsertClpDiagnosticImpression(
      dto,
      loginUserId,
    );
  }

  @UseGuards(JwtAuthGuard)
  @Post('clp-recommendations')
  @ApiOperation({ summary: 'Upsert CLP Recommendations' })
  @ApiBody({ type: UpsertClpRecommendationsDto })
  @ApiResponse({ status: 200, description: 'Success' })
  async upsertClpRecommendations(
    @Body() dto: UpsertClpRecommendationsDto,
    @Req() req: any,
  ) {
    const loginUserId = req.user.userId;

    return this.speechTherapistService.upsertClpRecommendations(
      dto,
      loginUserId,
    );
  }

  @UseGuards(JwtAuthGuard)
  @Post('cp-cerebral-palsy-history')
  @ApiOperation({ summary: 'Upsert CP Cerebral Palsy History' })
  @ApiBody({ type: UpsertCpCerebralPalsyHistoryDto })
  @ApiResponse({ status: 200, description: 'Success' })
  async upsertCpCerebralPalsyHistory(
    @Body() dto: UpsertCpCerebralPalsyHistoryDto,
    @Req() req: any,
  ) {
    const loginUserId = req.user.userId;

    return this.speechTherapistService.upsertCpCerebralPalsyHistory(
      dto,
      loginUserId,
    );
  }

  @UseGuards(JwtAuthGuard)
  @Post('cp-communication-profile')
  @ApiOperation({ summary: 'Upsert CP Communication Profile' })
  @ApiBody({ type: UpsertCpCommunicationProfileDto })
  @ApiResponse({ status: 200, description: 'Success' })
  async upsertCpCommunicationProfile(
    @Body() dto: UpsertCpCommunicationProfileDto,
    @Req() req: any,
  ) {
    const loginUserId = req.user.userId;

    return this.speechTherapistService.upsertCpCommunicationProfile(
      dto,
      loginUserId,
    );
  }

  @UseGuards(JwtAuthGuard)
  @Post('cp-speech-motor-assessment')
  @ApiOperation({ summary: 'Upsert CP Speech Motor Assessment' })
  @ApiBody({ type: UpsertCpSpeechMotorAssessmentDto })
  @ApiResponse({ status: 200, description: 'Success' })
  async upsertCpSpeechMotorAssessment(
    @Body() dto: UpsertCpSpeechMotorAssessmentDto,
    @Req() req: any,
  ) {
    const loginUserId = req.user.userId;

    return this.speechTherapistService.upsertCpSpeechMotorAssessment(
      dto,
      loginUserId,
    );
  }

  @UseGuards(JwtAuthGuard)
  @Post('cp-oral-peripheral-mechanism')
  @ApiOperation({ summary: 'Upsert CP Oral Peripheral Mechanism Exam' })
  @ApiBody({ type: UpsertCpOralPeripheralMechanismDto })
  @ApiResponse({ status: 200, description: 'Success' })
  async upsertCpOralPeripheralMechanism(
    @Body() dto: UpsertCpOralPeripheralMechanismDto,
    @Req() req: any,
  ) {
    const loginUserId = req.user.userId;

    return this.speechTherapistService.upsertCpOralPeripheralMechanism(
      dto,
      loginUserId,
    );
  }

  @UseGuards(JwtAuthGuard)
  @Post('cp-aac-alternate-modes')
  @ApiOperation({ summary: 'Upsert CP AAC Alternate Modes' })
  @ApiBody({ type: UpsertCpAacAlternateModesDto })
  @ApiResponse({ status: 200, description: 'Success' })
  async upsertCpAacAlternateModes(
    @Body() dto: UpsertCpAacAlternateModesDto,
    @Req() req: any,
  ) {
    const loginUserId = req.user.userId;

    return this.speechTherapistService.upsertCpAacAlternateModes(
      dto,
      loginUserId,
    );
  }

  @UseGuards(JwtAuthGuard)
  @Post('cp-formal-informal-tool-used')
  @ApiOperation({ summary: 'Upsert CP Formal Informal Tools Used' })
  @ApiBody({ type: UpsertCpFormalInformalToolUsedDto })
  @ApiResponse({ status: 200, description: 'Success' })
  async upsertCpFormalInformalToolUsed(
    @Body() dto: UpsertCpFormalInformalToolUsedDto,
    @Req() req: any,
  ) {
    const loginUserId = req.user.userId;

    return this.speechTherapistService.upsertCpFormalInformalToolUsed(
      dto,
      loginUserId,
    );
  }

  @UseGuards(JwtAuthGuard)
  @Post('cp-diagnostic-impression')
  @ApiOperation({ summary: 'Upsert CP Diagnostic Impression' })
  @ApiBody({ type: UpsertCpDiagnosticImpressionDto })
  @ApiResponse({ status: 200, description: 'Success' })
  async upsertCpDiagnosticImpression(
    @Body() dto: UpsertCpDiagnosticImpressionDto,
    @Req() req: any,
  ) {
    const loginUserId = req.user.userId;

    return this.speechTherapistService.upsertCpDiagnosticImpression(
      dto,
      loginUserId,
    );
  }

  @UseGuards(JwtAuthGuard)
  @Post('cp-provisional-diagnosis')
  @ApiOperation({ summary: 'Upsert CP Provisional Diagnosis' })
  @ApiBody({ type: UpsertCpProvisionalDiagnosisDto })
  @ApiResponse({ status: 200, description: 'Success' })
  async upsertCpProvisionalDiagnosis(
    @Body() dto: UpsertCpProvisionalDiagnosisDto,
    @Req() req: any,
  ) {
    const loginUserId = req.user.userId;

    return this.speechTherapistService.upsertCpProvisionalDiagnosis(
      dto,
      loginUserId,
    );
  }

  @UseGuards(JwtAuthGuard)
  @Post('cp-recommendations')
  @ApiOperation({ summary: 'Upsert CP Recommendations' })
  @ApiBody({ type: UpsertCpRecommendationsDto })
  @ApiResponse({ status: 200, description: 'Success' })
  async upsertCpRecommendations(
    @Body() dto: UpsertCpRecommendationsDto,
    @Req() req: any,
  ) {
    const loginUserId = req.user.userId;

    return this.speechTherapistService.upsertCpRecommendations(
      dto,
      loginUserId,
    );
  }

  @UseGuards(JwtAuthGuard)
  @Post('flc-case-history')
  @ApiOperation({ summary: 'Upsert Fluency Case History' })
  @ApiBody({ type: UpsertFlcCaseHistoryDto })
  @ApiResponse({ status: 200, description: 'Success' })
  async upsertFlcCaseHistory(
    @Body() dto: UpsertFlcCaseHistoryDto,
    @Req() req: any,
  ) {
    const loginUserId = req.user.userId;

    return this.speechTherapistService.upsertFlcCaseHistory(dto, loginUserId);
  }

  @UseGuards(JwtAuthGuard)
  @Post('flc-observational-findings')
  @ApiOperation({ summary: 'Upsert Fluency Observational Findings' })
  @ApiBody({ type: UpsertFlcObservationalFindingsDto })
  @ApiResponse({ status: 200, description: 'Success' })
  async upsertFlcObservationalFindings(
    @Body() dto: UpsertFlcObservationalFindingsDto,
    @Req() req: any,
  ) {
    const loginUserId = req.user.userId;

    return this.speechTherapistService.upsertFlcObservationalFindings(
      dto,
      loginUserId,
    );
  }

  @UseGuards(JwtAuthGuard)
  @Post('flc-characteristics')
  @ApiOperation({ summary: 'Upsert Fluency Characteristics' })
  @ApiBody({ type: UpsertFlcCharacteristicsDto })
  @ApiResponse({ status: 200, description: 'Success' })
  async upsertFlcCharacteristics(
    @Body() dto: UpsertFlcCharacteristicsDto,
    @Req() req: any,
  ) {
    const loginUserId = req.user.userId;

    return this.speechTherapistService.upsertFlcCharacteristics(
      dto,
      loginUserId,
    );
  }

  @UseGuards(JwtAuthGuard)
  @Post('flc-associated-secondary-behaviors')
  @ApiOperation({ summary: 'Upsert Fluency Associated Secondary Behaviors' })
  @ApiBody({ type: UpsertFlcAssociatedSecondaryBehaviorsDto })
  @ApiResponse({ status: 200, description: 'Success' })
  async upsertFlcAssociatedSecondaryBehaviors(
    @Body() dto: UpsertFlcAssociatedSecondaryBehaviorsDto,
    @Req() req: any,
  ) {
    const loginUserId = req.user.userId;

    return this.speechTherapistService.upsertFlcAssociatedSecondaryBehaviors(
      dto,
      loginUserId,
    );
  }

  @UseGuards(JwtAuthGuard)
  @Post('flc-impact-functional-communication')
  @ApiOperation({
    summary: 'Upsert Fluency Impact on Functional Communication',
  })
  @ApiBody({ type: UpsertFlcImpactFunctionalCommunicationDto })
  @ApiResponse({ status: 200, description: 'Success' })
  async upsertFlcImpactFunctionalCommunication(
    @Body() dto: UpsertFlcImpactFunctionalCommunicationDto,
    @Req() req: any,
  ) {
    const loginUserId = req.user.userId;

    return this.speechTherapistService.upsertFlcImpactFunctionalCommunication(
      dto,
      loginUserId,
    );
  }

  @UseGuards(JwtAuthGuard)
  @Post('flc-formal-informal-assessments-used')
  @ApiOperation({ summary: 'Upsert Fluency Formal/Informal Assessments Used' })
  @ApiBody({ type: UpsertFlcFormalInformalAssessmentsUsedDto })
  @ApiResponse({ status: 200, description: 'Success' })
  async upsertFlcFormalInformalAssessmentsUsed(
    @Body() dto: UpsertFlcFormalInformalAssessmentsUsedDto,
    @Req() req: any,
  ) {
    const loginUserId = req.user.userId;

    return this.speechTherapistService.upsertFlcFormalInformalAssessmentsUsed(
      dto,
      loginUserId,
    );
  }

  @UseGuards(JwtAuthGuard)
  @Post('flc-severity-rating')
  async upsertFlcSeverityRating(
    @Body() dto: UpsertFlcSeverityRatingDto,
    @Req() req: any,
  ) {
    const loginUserId = req.user.userId;

    return this.speechTherapistService.upsertFlcSeverityRating(
      dto,
      loginUserId,
    );
  }

  @UseGuards(JwtAuthGuard)
  @Post('flc-clinical-impression')
  async upsertFlcClinicalImpression(
    @Body() dto: UpsertFlcClinicalImpressionDto,
    @Req() req: any,
  ) {
    const loginUserId = req.user.userId;

    return this.speechTherapistService.upsertFlcClinicalImpression(
      dto,
      loginUserId,
    );
  }
  // @UseGuards(JwtAuthGuard)
  // @Post('recommendations')
  // async upsertFlcRecommendations(
  //   @Body() dto: UpsertFlcRecommendationsDto,
  //   @Req() req: any,
  // ) {
  //   const loginUserId = req.user.userId;

  //   return this.speechTherapistService.upsertFlcRecommendations(
  //     dto,
  //     loginUserId,
  //   );
  // }
}
