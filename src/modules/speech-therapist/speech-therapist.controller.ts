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
}
