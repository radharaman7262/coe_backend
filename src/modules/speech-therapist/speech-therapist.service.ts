import {
  BadRequestException,
  Injectable,
  InternalServerErrorException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { GslBehavioralObservation } from './entities/gsl-behavioral-observation.entity';
import { UpsertGslBehavioralObservationDto } from './dto/upsert-gsl-behavioral-observation.dto';
import { GslCommunicationProfile } from './entities/gsl-communication-profile.entity';
import { UpsertGslCommunicationProfileDto } from './dto/upsert-gsl-communication-profile.dto';
import { GslAttentionImpulseControlActivityLevel } from './entities/gsl-attention-impulse-control-activity-level.entity';
import { UpsertGslAttentionImpulseControlActivityLevelDto } from './dto/upsert-gsl-attention-impulse-control-activity-level.dto';
import { GslSpeechVoiceOroMotorProfile } from './entities/gsl-speech-voice-oro-motor-profile.entity';
import { UpsertGslSpeechVoiceOroMotorProfileDto } from './dto/upsert-gsl-speech-voice-oro-motor-profile.dto';
import { GslSensoryProfileObserved } from './entities/gsl-sensory-profile-observed.entity';
import { UpsertGslSensoryProfileObservedDto } from './dto/upsert-gsl-sensory-profile-observed.dto';
import { GslFormalToolUsed } from './entities/gsl-formal-tool-used.entity';
import { UpsertGslFormalToolUsedDto } from './dto/upsert-gsl-formal-tool-used.dto';
import { GslDiagnosticFormulation } from './entities/gsl-diagnostic-formulation.entity';
import { UpsertGslDiagnosticFormulationDto } from './dto/upsert-gsl-diagnostic-formulation.dto';
import { GslProvisionalDiagnosis } from './entities/gsl-provisional-diagnosis.entity';
import { UpsertGslProvisionalDiagnosisDto } from './dto/upsert-gsl-provisional-diagnosis.dto';
import { GslRecommendations } from './entities/gsl-recommendations.entity';
import { UpsertGslRecommendationsDto } from './dto/upsert-gsl-recommendations.dto';
import { CpCerebralPalsyHistory } from './entities/cp-cerebral-palsy-history.entity';
import { UpsertCpCerebralPalsyHistoryDto } from './dto/upsert-cp-cerebral-palsy-history.dto';
import { ClpCleftLipPalateHistory } from './entities/clp-cleft-lip-palate-history.entity';
import { UpsertClpCleftLipPalateHistoryDto } from './dto/upsert-clp-cleft-lip-palate-history.dto';
import { UpsertClpDevelopmentalMilestonesDto } from './dto/upsert-clp-developmental-milestones.dto';
import { ClpDevelopmentalMilestones } from './entities/clp-developmental-milestones.entity';
import { UpsertClpCommunicationProfileClpDto } from './dto/upsert-clp-communication-profile.dto';
import { ClpCommunicationProfileClp } from './entities/clp-communication-profile.entity';
import { UpsertClpSpeechArticulationDto } from './dto/upsert-clp-speech-articulation.dto';
import { ClpSpeechArticulation } from './entities/clp-speech-articulation.entity';
import { UpsertClpResonanceVoiceDto } from './dto/upsert-clp-resonance-voice.dto';
import { ClpResonanceVoice } from './entities/clp-resonance-voice.entity';
import { UpsertClpOralPeripheralMechanismExamDto } from './dto/upsert-clp-oral-peripheral-mechanism-exam.dto';
import { ClpOralPeripheralMechanismExam } from './entities/clp-oral-peripheral-mechanism-exam.entity';
import { ClpFormalInformalToolsUsed } from './entities/clp-formal-informal-tools-used.entity';
import { UpsertClpFormalInformalToolsUsedDto } from './dto/upsert-clp-formal-informal-tools-used.dto';
import { UpsertClpDiagnosticImpressionDto } from './dto/upsert-clp-diagnostic-impression.dto';
import { ClpDiagnosticImpression } from './entities/clp-diagnostic-impression.entity';
import { UpsertClpRecommendationsDto } from './dto/upsert-clp-recommendations.dto';
import { ClpRecommendations } from './entities/clp-recommendations.entity';
import { CpCommunicationProfile } from './entities/cp-communication-profile.entity';
import { UpsertCpCommunicationProfileDto } from './dto/upsert-cp-communication-profile.dto';
import { CpSpeechMotorAssessment } from './entities/cp-speech-motor-assessment.entity';
import { UpsertCpSpeechMotorAssessmentDto } from './dto/upsert-cp-speech-motor-assessment.dto';
import { CpOralPeripheralMechanismExam } from './entities/cp-oral-peripheral-mechanism-exam.entity';
import { UpsertCpOralPeripheralMechanismDto } from './dto/upsert-cp-oral-peripheral-mechanism.dto';
import { CpAacAlternateModes } from './entities/cp-aac-alternate-modes.entity';
import { UpsertCpAacAlternateModesDto } from './dto/upsert-cp-aac-alternate-modes.dto';
import { CpFormalInformalToolUsed } from './entities/cp-formal-informal-tool-used.entity';
import { UpsertCpFormalInformalToolUsedDto } from './dto/upsert-cp-formal-informal-tool-used.dto';
import { CpDiagnosticImpression } from './entities/cp-diagnostic-impression.entity';
import { CpProvisionalDiagnosis } from './entities/cp-provisional-diagnosis.entity';
import { UpsertCpProvisionalDiagnosisDto } from './dto/upsert-cp-provisional-diagnosis.dto';
import { CpRecommendations } from './entities/cp-recommendations.entity';
import { UpsertCpRecommendationsDto } from './dto/upsert-cp-recommendations.dto';
import { UpsertVoiceCaseHistoryVoiceSpecificDto } from './dto/upsert-voice-case-history.dto';
import { VoiceCaseHistoryVoiceSpecific } from './entities/voice-case-history.entity';
import { UpsertVoiceBehavioralClinicalObservationsDto } from './dto/voice-behavioral-clincal-observations.dto';
import { VoiceBehavioralClinicalObservations } from './entities/voice-behavioral-clinical-observations.entity';
import { UpsertVoicePerceptionAnalysisDto } from './dto/upsert-voice-perception-analysis.dto';
import { VoicePerceptionAnalysis } from './entities/voice-perception-analysis.entity';
import { UpsertVoiceAcousticAnalysisDto } from './dto/upsert-voice-acoustic-analysis.dto';
import { VoiceAcousticAnalysis } from './entities/voice-acoustic-analysis.entity';
import { UpsertVoiceAerodynamicPhysiologicalAspectsDto } from './dto/upsert-voice-aerodynamic-physiological-aspects.dto';
import { VoiceAerodynamicPhysiologicalAspects } from './entities/voice-aerodynamic-physiological-aspects.entity';
import { UpsertVoiceOralPeripheralMechanismExaminationDto } from './dto/upsert-voice-oral-peripheral-mechanism-examination.dto';
import { VoiceOralPeripheralMechanismExamination } from './entities/voice-oral-peripheral-mechanism-examination.entity';
import { UpsertVoiceImpactCommunicationPsychosocialFunctioningDto } from './dto/upsert-voice-impact-communication-psychosocial-functioning.dto';
import { VoiceImpactCommunicationPsychosocialFunctioning } from './entities/voice-impact-communication-psychosocial-functioning.entity';
import { UpsertVoiceFormalToolsUsedDto } from './dto/upsert-voice-formal-tools-used.dto';
import { VoiceFormalToolsUsed } from './entities/voice-formal-tools-used.entity';
import { UpsertVoiceDiagnosticImpressionDto } from './dto/upsert-voice-diagnostic-impression.dto';
import { VoiceDiagnosticImpression } from './entities/voice-diagnostic-impression.entity';

@Injectable()
export class SpeechTherapistService {
  constructor(
    @InjectRepository(GslBehavioralObservation)
    private readonly gslBehavioralObservationRepository: Repository<GslBehavioralObservation>,
    @InjectRepository(GslCommunicationProfile)
    private readonly gslCommunicationProfileRepository: Repository<GslCommunicationProfile>,
    @InjectRepository(GslAttentionImpulseControlActivityLevel)
    private readonly gslAttentionImpulseControlActivityLevelRepository: Repository<GslAttentionImpulseControlActivityLevel>,
    @InjectRepository(GslSpeechVoiceOroMotorProfile)
    private readonly gslSpeechVoiceOroMotorProfileRepository: Repository<GslSpeechVoiceOroMotorProfile>,
    @InjectRepository(GslSensoryProfileObserved)
    private readonly gslSensoryProfileObservedRepository: Repository<GslSensoryProfileObserved>,
    @InjectRepository(GslFormalToolUsed)
    private readonly gslFormalToolUsedRepository: Repository<GslFormalToolUsed>,
    @InjectRepository(GslDiagnosticFormulation)
    private readonly gslDiagnosticFormulationRepository: Repository<GslDiagnosticFormulation>,
    @InjectRepository(GslProvisionalDiagnosis)
    private readonly gslProvisionalDiagnosisRepository: Repository<GslProvisionalDiagnosis>,
    @InjectRepository(GslRecommendations)
    private readonly gslRecommendationsRepository: Repository<GslRecommendations>,
    @InjectRepository(CpCerebralPalsyHistory)
    private readonly cpCerebralPalsyHistoryRepository: Repository<CpCerebralPalsyHistory>,
    @InjectRepository(ClpCleftLipPalateHistory)
    private readonly clpCleftLipPalateHistoryRepository: Repository<ClpCleftLipPalateHistory>,
    @InjectRepository(ClpDevelopmentalMilestones)
    private readonly clpDevelopmentalMilestonesRepository: Repository<ClpDevelopmentalMilestones>,
    @InjectRepository(ClpCommunicationProfileClp)
    private readonly clpCommunicationProfileRepository: Repository<ClpCommunicationProfileClp>,
    @InjectRepository(ClpSpeechArticulation)
    private readonly clpSpeechArticulationRepository: Repository<ClpSpeechArticulation>,
    @InjectRepository(ClpResonanceVoice)
    private readonly clpResonanceVoiceRepository: Repository<ClpResonanceVoice>,
    @InjectRepository(ClpOralPeripheralMechanismExam)
    private readonly clpOralPeripheralMechanismExamRepository: Repository<ClpOralPeripheralMechanismExam>,
    @InjectRepository(ClpFormalInformalToolsUsed)
    private readonly clpFormalInformalToolsUsedRepository: Repository<ClpFormalInformalToolsUsed>,
    @InjectRepository(ClpDiagnosticImpression)
    private readonly clpDiagnosticImpressionRepository: Repository<ClpDiagnosticImpression>,
    @InjectRepository(ClpRecommendations)
    private readonly clpRecommendationsRepository: Repository<ClpRecommendations>,
    @InjectRepository(CpCommunicationProfile)
    private readonly cpCommunicationProfileRepository: Repository<CpCommunicationProfile>,
    @InjectRepository(CpSpeechMotorAssessment)
    private readonly cpSpeechMotorAssessmentRepository: Repository<CpSpeechMotorAssessment>,
    @InjectRepository(CpOralPeripheralMechanismExam)
    private readonly cpOralPeripheralRepository: Repository<CpOralPeripheralMechanismExam>,
    @InjectRepository(CpAacAlternateModes)
    private readonly cpAacAlternateModesRepository: Repository<CpAacAlternateModes>,
    @InjectRepository(CpFormalInformalToolUsed)
    private readonly cpFormalInformalToolUsedRepository: Repository<CpFormalInformalToolUsed>,
    @InjectRepository(CpDiagnosticImpression)
    private readonly cpDiagnosticImpressionRepository: Repository<CpDiagnosticImpression>,
    @InjectRepository(CpProvisionalDiagnosis)
    private readonly cpProvisionalDiagnosisRepository: Repository<CpProvisionalDiagnosis>,
    @InjectRepository(CpRecommendations)
    private readonly cpRecommendationsRepository: Repository<CpRecommendations>,
    @InjectRepository(VoiceCaseHistoryVoiceSpecific)
    private readonly voiceCaseHistoryVoiceSpecificRepository: Repository<VoiceCaseHistoryVoiceSpecific>,
    @InjectRepository(VoiceBehavioralClinicalObservations)
    private readonly voiceBehavioralClinicalObservationsRepository: Repository<VoiceBehavioralClinicalObservations>,
    @InjectRepository(VoicePerceptionAnalysis)
    private readonly voicePerceptionAnalysisRepository: Repository<VoicePerceptionAnalysis>,
    @InjectRepository(VoiceAcousticAnalysis)
    private readonly voiceAcousticAnalysisRepository: Repository<VoiceAcousticAnalysis>,
    @InjectRepository(VoiceAerodynamicPhysiologicalAspects)
    private readonly voiceAerodynamicPhysiologicalAspectsRepository: Repository<VoiceAerodynamicPhysiologicalAspects>,
    @InjectRepository(VoiceOralPeripheralMechanismExamination)
    private readonly voiceOralPeripheralMechanismExaminationRepository: Repository<VoiceOralPeripheralMechanismExamination>,
    @InjectRepository(VoiceImpactCommunicationPsychosocialFunctioning)
    private readonly voiceImpactCommunicationPsychosocialFunctioningRepository: Repository<VoiceImpactCommunicationPsychosocialFunctioning>,
    @InjectRepository(VoiceFormalToolsUsed)
    private readonly voiceFormalToolsUsedRepository: Repository<VoiceFormalToolsUsed>,
    @InjectRepository(VoiceDiagnosticImpression)
    private readonly voiceDiagnosticImpressionRepository: Repository<VoiceDiagnosticImpression>,
  ) {}

  protected async baseUpsert(
    repository: Repository<any>,
    dto: any,
    loginUserId: number,
  ) {
    try {
      if (!dto?.studentId) {
        throw new BadRequestException('studentId is required');
      }

      let record = await repository.findOne({
        where: {
          studentId: dto.studentId,
          createdBy: loginUserId,
        },
      });

      let operation: 'CREATED' | 'UPDATED';

      // UPDATE
      if (record) {
        Object.assign(record, dto);
        record.updatedBy = loginUserId;

        record = await repository.save(record);
        operation = 'UPDATED';
      } else {
        // CREATE
        record = repository.create({
          ...dto,
          createdBy: loginUserId,
          updatedBy: loginUserId,
          status: 1,
        });

        record = await repository.save(record);
        operation = 'CREATED';
      }

      return {
        operation,
        data: record,
      };
    } catch (error) {
      console.error('BaseUpsert Error:', error);
      throw new InternalServerErrorException(
        error?.message || 'Internal Server Error',
      );
    }
  }

  async upsertGslBehavioralObservation(
    dto: UpsertGslBehavioralObservationDto,
    loginUserId: number,
  ) {
    return this.baseUpsert(
      this.gslBehavioralObservationRepository,
      dto,
      loginUserId,
    );
  }

  async upsertGslCommunicationProfile(
    dto: UpsertGslCommunicationProfileDto,
    loginUserId: number,
  ) {
    return this.baseUpsert(
      this.gslCommunicationProfileRepository,
      dto,
      loginUserId,
    );
  }

  async upsertAttentionImpulseControlActivityLevel(
    dto: UpsertGslAttentionImpulseControlActivityLevelDto,
    loginUserId: number,
  ) {
    return this.baseUpsert(
      this.gslAttentionImpulseControlActivityLevelRepository,
      dto,
      loginUserId,
    );
  }

  async upsertSpeechVoiceOroMotorProfile(
    dto: UpsertGslSpeechVoiceOroMotorProfileDto,
    loginUserId: number,
  ) {
    return this.baseUpsert(
      this.gslSpeechVoiceOroMotorProfileRepository,
      dto,
      loginUserId,
    );
  }

  async upsertSensoryProfileObserved(
    dto: UpsertGslSensoryProfileObservedDto,
    loginUserId: number,
  ) {
    return this.baseUpsert(
      this.gslSensoryProfileObservedRepository,
      dto,
      loginUserId,
    );
  }

  async upsertFormalToolUsed(
    dto: UpsertGslFormalToolUsedDto,
    loginUserId: number,
  ) {
    return this.baseUpsert(this.gslFormalToolUsedRepository, dto, loginUserId);
  }

  async upsertDiagnosticFormulation(
    dto: UpsertGslDiagnosticFormulationDto,
    loginUserId: number,
  ) {
    return this.baseUpsert(
      this.gslDiagnosticFormulationRepository,
      dto,
      loginUserId,
    );
  }

  async upsertProvisionalDiagnosis(
    dto: UpsertGslProvisionalDiagnosisDto,
    loginUserId: number,
  ) {
    return this.baseUpsert(
      this.gslProvisionalDiagnosisRepository,
      dto,
      loginUserId,
    );
  }

  async upsertRecommendations(
    dto: UpsertGslRecommendationsDto,
    loginUserId: number,
  ) {
    return this.baseUpsert(this.gslRecommendationsRepository, dto, loginUserId);
  }

  async upsertClpCleftLipPalateHistory(
    dto: UpsertClpCleftLipPalateHistoryDto,
    loginUserId: number,
  ) {
    try {
      return this.baseUpsert(
        this.clpCleftLipPalateHistoryRepository,
        dto,
        loginUserId,
      );
    } catch (error) {
      console.error(error);
    }
  }

  async upsertClpDevelopmentalMilestones(
    dto: UpsertClpDevelopmentalMilestonesDto,
    loginUserId: number,
  ) {
    try {
      return this.baseUpsert(
        this.clpDevelopmentalMilestonesRepository,
        dto,
        loginUserId,
      );
    } catch (error) {
      console.error(error);
    }
  }

  async upsertClpCommunicationProfile(
    dto: UpsertClpCommunicationProfileClpDto,
    loginUserId: number,
  ) {
    try {
      return this.baseUpsert(
        this.clpCommunicationProfileRepository,
        dto,
        loginUserId,
      );
    } catch (error) {
      console.error(error);
    }
  }

  async upsertClpSpeechArticulation(
    dto: UpsertClpSpeechArticulationDto,
    loginUserId: number,
  ) {
    try {
      return this.baseUpsert(
        this.clpSpeechArticulationRepository,
        dto,
        loginUserId,
      );
    } catch (error) {
      console.error(error);
    }
  }

  async upsertClpResonanceVoice(
    dto: UpsertClpResonanceVoiceDto,
    loginUserId: number,
  ) {
    try {
      return this.baseUpsert(
        this.clpResonanceVoiceRepository,
        dto,
        loginUserId,
      );
    } catch (error) {
      console.error(error);
    }
  }

  async upsertClpOralPeripheralMechanismExam(
    dto: UpsertClpOralPeripheralMechanismExamDto,
    loginUserId: number,
  ) {
    try {
      return this.baseUpsert(
        this.clpOralPeripheralMechanismExamRepository,
        dto,
        loginUserId,
      );
    } catch (error) {
      console.error(error);
    }
  }

  async upsertClpFormalInformalToolsUsed(
    dto: UpsertClpFormalInformalToolsUsedDto,
    loginUserId: number,
  ) {
    try {
      return this.baseUpsert(
        this.clpFormalInformalToolsUsedRepository,
        dto,
        loginUserId,
      );
    } catch (error) {
      console.error(error);
    }
  }

  async upsertClpDiagnosticImpression(
    dto: UpsertClpDiagnosticImpressionDto,
    loginUserId: number,
  ) {
    try {
      return this.baseUpsert(
        this.clpDiagnosticImpressionRepository,
        dto,
        loginUserId,
      );
    } catch (error) {
      console.error(error);
    }
  }

  async upsertClpRecommendations(
    dto: UpsertClpRecommendationsDto,
    loginUserId: number,
  ) {
    return this.baseUpsert(this.clpRecommendationsRepository, dto, loginUserId);
  }

  async upsertCpCerebralPalsyHistory(
    dto: UpsertCpCerebralPalsyHistoryDto,
    loginUserId: number,
  ) {
    return this.baseUpsert(
      this.cpCerebralPalsyHistoryRepository,
      dto,
      loginUserId,
    );
  }

  async upsertCpCommunicationProfile(
    dto: UpsertCpCommunicationProfileDto,
    loginUserId: number,
  ) {
    return this.baseUpsert(
      this.cpCommunicationProfileRepository,
      dto,
      loginUserId,
    );
  }

  async upsertCpSpeechMotorAssessment(
    dto: UpsertCpSpeechMotorAssessmentDto,
    loginUserId: number,
  ) {
    return this.baseUpsert(
      this.cpSpeechMotorAssessmentRepository,
      dto,
      loginUserId,
    );
  }

  async upsertCpOralPeripheralMechanism(
    dto: UpsertCpOralPeripheralMechanismDto,
    loginUserId: number,
  ) {
    return this.baseUpsert(this.cpOralPeripheralRepository, dto, loginUserId);
  }

  async upsertCpAacAlternateModes(
    dto: UpsertCpAacAlternateModesDto,
    loginUserId: number,
  ) {
    return this.baseUpsert(
      this.cpAacAlternateModesRepository,
      dto,
      loginUserId,
    );
  }

  async upsertCpFormalInformalToolUsed(
    dto: UpsertCpFormalInformalToolUsedDto,
    loginUserId: number,
  ) {
    return this.baseUpsert(
      this.cpFormalInformalToolUsedRepository,
      dto,
      loginUserId,
    );
  }

  async upsertCpDiagnosticImpression(
    dto: UpsertClpDiagnosticImpressionDto,
    loginUserId: number,
  ) {
    return this.baseUpsert(
      this.cpDiagnosticImpressionRepository,
      dto,
      loginUserId,
    );
  }

  async upsertCpProvisionalDiagnosis(
    dto: UpsertCpProvisionalDiagnosisDto,
    loginUserId: number,
  ) {
    return this.baseUpsert(
      this.cpProvisionalDiagnosisRepository,
      dto,
      loginUserId,
    );
  }

  async upsertCpRecommendations(
    dto: UpsertCpRecommendationsDto,
    loginUserId: number,
  ) {
    return this.baseUpsert(this.cpRecommendationsRepository, dto, loginUserId);
  }

  //===================VOICE===================

  async upsertVoiceCaseHistoryVoiceSpecific(
    dto: UpsertVoiceCaseHistoryVoiceSpecificDto,
    loginUserId: number,
  ) {
    return this.baseUpsert(
      this.voiceCaseHistoryVoiceSpecificRepository,
      dto,
      loginUserId,
    );
  }

  async upsertVoiceBehavioralClinicalObservations(
    dto: UpsertVoiceBehavioralClinicalObservationsDto,
    loginUserId: number,
  ) {
    return this.baseUpsert(
      this.voiceBehavioralClinicalObservationsRepository,
      dto,
      loginUserId,
    );
  }

  async upsertVoicePerceptionAnalysis(
    dto: UpsertVoicePerceptionAnalysisDto,
    loginUserId: number,
  ) {
    return this.baseUpsert(
      this.voicePerceptionAnalysisRepository,
      dto,
      loginUserId,
    );
  }

  async upsertVoiceAcousticAnalysis(
    dto: UpsertVoiceAcousticAnalysisDto,
    loginUserId: number,
  ) {
    return this.baseUpsert(
      this.voiceAcousticAnalysisRepository,
      dto,
      loginUserId,
    );
  }

  async upsertVoiceAerodynamicPhysiologicalAspects(
    dto: UpsertVoiceAerodynamicPhysiologicalAspectsDto,
    loginUserId: number,
  ) {
    return this.baseUpsert(
      this.voiceAerodynamicPhysiologicalAspectsRepository,
      dto,
      loginUserId,
    );
  }

  async upsertVoiceOralPeripheralMechanismExamination(
    dto: UpsertVoiceOralPeripheralMechanismExaminationDto,
    loginUserId: number,
  ) {
    return this.baseUpsert(
      this.voiceOralPeripheralMechanismExaminationRepository,
      dto,
      loginUserId,
    );
  }

  async upsertVoiceImpactCommunicationPsychosocialFunctioning(
    dto: UpsertVoiceImpactCommunicationPsychosocialFunctioningDto,
    loginUserId: number,
  ) {
    return this.baseUpsert(
      this.voiceImpactCommunicationPsychosocialFunctioningRepository,
      dto,
      loginUserId,
    );
  }

  async upsertVoiceFormalToolsUsed(
    dto: UpsertVoiceFormalToolsUsedDto,
    loginUserId: number,
  ) {
    return this.baseUpsert(
      this.voiceFormalToolsUsedRepository,
      dto,
      loginUserId,
    );
  }

  async upsertVoiceDiagnosticImpression(
    dto: UpsertVoiceDiagnosticImpressionDto,
    loginUserId: number,
  ) {
    return this.baseUpsert(
      this.voiceDiagnosticImpressionRepository,
      dto,
      loginUserId,
    );
  }
}
