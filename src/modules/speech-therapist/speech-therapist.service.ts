import {
  BadRequestException,
  HttpException,
  HttpStatus,
  Injectable,
  InternalServerErrorException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { DataSource, QueryRunner, Repository } from 'typeorm';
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
import { FlcCaseHistory } from './entities/flc-case-history.entity';
import { UpsertFlcCaseHistoryDto } from './dto/upsert-flc-case-history.dto';
import { FlcObservationalFindingsAssessment } from './entities/flc-observational-findings.entity';
import { UpsertFlcObservationalFindingsDto } from './dto/upsert-flc-observational-findings.dto';
import { UpsertFlcCharacteristicsDto } from './dto/upsert-flc-characteristics.dto';
import { FlcCharacteristics } from './entities/flc-characteristics.entity';
import { FlcAssociatedSecondaryBehaviors } from './entities/flc-associated-secondary-behaviors.entity';
import { UpsertFlcAssociatedSecondaryBehaviorsDto } from './dto/upsert-flc-associated-secondary-behaviors.dto';
import { FlcImpactFunctionalCommunication } from './entities/flc-impact-functional-communication.entity';
import { UpsertFlcImpactFunctionalCommunicationDto } from './dto/upsert-flc-impact-functional-communication.dto';
import { UpsertFlcFormalInformalAssessmentsUsedDto } from './dto/upsert-flc-formal-informal-assessments-used.dto';
import { FlcFormalInformalAssessmentsUsed } from './entities/flc-formal-informal-assessments-used.entity';
import { UpsertFlcSeverityRatingDto } from './dto/upsert-flc-severity-rating.dto';
import { FlcSeverityRating } from './entities/flc-severity-rating.entity';
import { FlcClinicalImpression } from './entities/flc-clinical-impression.entity';
import { UpsertFlcClinicalImpressionDto } from './dto/upsert.flc-clinical-impression.dto';
import { FlcRecommendations } from './entities/flc-recommendations.entity';
import { UpsertFlcRecommendationsDto } from './dto/upsert-flc-recommendations.dto';
import {
  SlotBookingMaster,
  SlotTimeMaster,
  TransferMapping,
} from '../slots/entities/slot.entity';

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
import { VoiceRecommendations } from './entities/voice-recommendations.entity';
import { UpsertVoiceRecommendationsDto } from './dto/upsert-voice-recommendations.dto';
import { SsdRecommendations } from './entities/ssd-recommendations.entity';
import { UpsertSsdRecommendationsDto } from './dto/upsert-ssd-recommendations.dto';
import { getAvailableSlotsQuery } from 'src/utils/rawQueries';
import { SsdCommunicationProfile } from './entities/ssd-communication-profile.entity';
import { UpsertSsdCommunicationProfileDto } from './dto/upsert-ssd-communication-profile.dto';
import { SsdSpeechPhonology } from './entities/ssd-speech-phonology.entity';
import { UpsertSsdSpeechPhonologyDto } from './dto/upsert-ssd-speech-phonology.dto';
import { SsdOralPeripheralMechanismExamination } from './entities/ssd-oral-peripheral-mechanism-examination.entity';
import { UpsertSsdOralPeripheralMechanismExaminationDto } from './dto/upsert-ssd-oral-peripheral-mechanism-examination.dto';
import { SsdFormalInformalTools } from './entities/ssd-formal-informal-tools.entity';
import { UpsertSsdFormalInformalToolsDto } from './dto/upsert-ssd-formal-informal-tools.dto';
import { SsdDiagnosticImpression } from './entities/ssd-diagnostic-impression.entity';
import { UpsertSsdDiagnosticImpressionDto } from './dto/upsert-ssd-diagnostic-impression.dto';
import { AssignMultiSlotDto } from './dto/assign-session.dto';
import { UserMaster } from '../users/entities/user.entity';
import { Student } from '../students/entities/student.entity';
import { first } from 'rxjs';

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
    @InjectRepository(FlcCaseHistory)
    private readonly flcCaseHistoryRepository: Repository<FlcCaseHistory>,
    @InjectRepository(FlcObservationalFindingsAssessment)
    private readonly flcObservationalRepository: Repository<FlcObservationalFindingsAssessment>,
    @InjectRepository(FlcCharacteristics)
    private readonly flcCharacteristicsRepository: Repository<FlcCharacteristics>,
    @InjectRepository(FlcAssociatedSecondaryBehaviors)
    private readonly flcSecondaryBehaviorRepository: Repository<FlcAssociatedSecondaryBehaviors>,
    @InjectRepository(FlcImpactFunctionalCommunication)
    private readonly flcImpactRepository: Repository<FlcImpactFunctionalCommunication>,
    @InjectRepository(FlcFormalInformalAssessmentsUsed)
    private readonly flcFormalInformalRepository: Repository<FlcFormalInformalAssessmentsUsed>,
    @InjectRepository(FlcSeverityRating)
    private readonly flcSeverityRepository: Repository<FlcSeverityRating>,
    @InjectRepository(FlcClinicalImpression)
    private readonly flcClinicalRepository: Repository<FlcClinicalImpression>,
    @InjectRepository(FlcRecommendations)
    private readonly flcRecommendationsRepository: Repository<FlcRecommendations>,
    //voice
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
    @InjectRepository(VoiceRecommendations)
    private readonly voiceRecommendationsRepository: Repository<VoiceRecommendations>,
    @InjectRepository(SsdRecommendations)
    private readonly ssdRecommendationsRepository: Repository<SsdRecommendations>,
    @InjectRepository(SsdCommunicationProfile)
    private readonly ssdCommunicationProfileRepository: Repository<SsdCommunicationProfile>,
    @InjectRepository(SsdSpeechPhonology)
    private readonly ssdSpeechPhonologyRepository: Repository<SsdSpeechPhonology>,
    @InjectRepository(SsdOralPeripheralMechanismExamination)
    private readonly ssdOralPeripheralMechanismExaminationRepository: Repository<SsdOralPeripheralMechanismExamination>,
    @InjectRepository(SsdFormalInformalTools)
    private readonly ssdFormalInformalToolsRepository: Repository<SsdFormalInformalTools>,
    @InjectRepository(SsdDiagnosticImpression)
    private readonly repo: Repository<SsdDiagnosticImpression>,
    private dataSource: DataSource,
    @InjectRepository(UserMaster)
    private readonly userRepository: Repository<UserMaster>,

    @InjectRepository(Student)
    private readonly studentRepository: Repository<Student>,

    @InjectRepository(SlotTimeMaster)
    private readonly slotTimeMasterRepo: Repository<SlotTimeMaster>,

    @InjectRepository(SlotBookingMaster)
    private readonly slotBookingRepo: Repository<SlotBookingMaster>,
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
    } catch (error: any) {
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
    const queryRunner =
      this.gslRecommendationsRepository.manager.connection.createQueryRunner();

    await queryRunner.connect();
    await queryRunner.startTransaction();

    try {
      const { isSame } = await this.checkSameParentFormQR(
        queryRunner,
        dto.studentId,
        loginUserId,
        dto.parnetFormId,
      );

      let result;

      if (isSame) {
        // ✅ always use queryRunner
        result = await this.baseUpsert(
          queryRunner.manager.getRepository(GslRecommendations),
          dto,
          loginUserId,
        );

        await queryRunner.manager.update(
          SlotBookingMaster,
          {
            student: { id: dto.studentId },
            user: { id: loginUserId },
            sessionType: 1,
          },
          { status: '1' },
        );

        await queryRunner.manager.update(
          TransferMapping,
          {
            student: { id: dto.studentId },
            toUser: { id: loginUserId },
            finalSubmit: '0',
          },
          {
            status: '1',
            finalSubmit: '1',
          },
        );
      } else {
        // ✅ still inside transaction
        result = await this.baseUpsert(
          queryRunner.manager.getRepository(GslRecommendations),
          dto,
          loginUserId,
        );
      }

      await queryRunner.commitTransaction();
      return result;
    } catch (error: any) {
      await queryRunner.rollbackTransaction();
      throw new InternalServerErrorException(error.message);
    } finally {
      await queryRunner.release();
    }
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
    const queryRunner =
      this.clpRecommendationsRepository.manager.connection.createQueryRunner();

    await queryRunner.connect();
    await queryRunner.startTransaction();

    try {
      const { isSame } = await this.checkSameParentFormQR(
        queryRunner,
        dto.studentId,
        loginUserId,
        dto.parnetFormId,
      );

      let result;

      if (isSame) {
        // ✅ always use queryRunner
        result = await this.baseUpsert(
          queryRunner.manager.getRepository(ClpRecommendations),
          dto,
          loginUserId,
        );

        await queryRunner.manager.update(
          SlotBookingMaster,
          {
            student: { id: dto.studentId },
            user: { id: loginUserId },
            sessionType: 1,
          },
          { status: '1' },
        );

        await queryRunner.manager.update(
          TransferMapping,
          {
            student: { id: dto.studentId },
            toUser: { id: loginUserId },
            finalSubmit: '0',
          },
          {
            status: '1',
            finalSubmit: '1',
          },
        );
      } else {
        // ✅ still inside transaction
        result = await this.baseUpsert(
          queryRunner.manager.getRepository(ClpRecommendations),
          dto,
          loginUserId,
        );
      }

      await queryRunner.commitTransaction();
      return result;
    } catch (error: any) {
      await queryRunner.rollbackTransaction();
      throw new InternalServerErrorException(error.message);
    } finally {
      await queryRunner.release();
    }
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
    const queryRunner =
      this.cpRecommendationsRepository.manager.connection.createQueryRunner();

    await queryRunner.connect();
    await queryRunner.startTransaction();

    try {
      const { isSame } = await this.checkSameParentFormQR(
        queryRunner,
        dto.studentId,
        loginUserId,
        dto.parnetFormId,
      );

      let result;

      if (isSame) {
        // ✅ always use queryRunner
        result = await this.baseUpsert(
          queryRunner.manager.getRepository(CpRecommendations),
          dto,
          loginUserId,
        );

        await queryRunner.manager.update(
          SlotBookingMaster,
          {
            student: { id: dto.studentId },
            user: { id: loginUserId },
            sessionType: 1,
          },
          { status: '1' },
        );

        await queryRunner.manager.update(
          TransferMapping,
          {
            student: { id: dto.studentId },
            toUser: { id: loginUserId },
            finalSubmit: '0',
          },
          {
            status: '1',
            finalSubmit: '1',
          },
        );
      } else {
        // ✅ still inside transaction
        result = await this.baseUpsert(
          queryRunner.manager.getRepository(CpRecommendations),
          dto,
          loginUserId,
        );
      }

      await queryRunner.commitTransaction();
      return result;
    } catch (error: any) {
      await queryRunner.rollbackTransaction();
      throw new InternalServerErrorException(error.message);
    } finally {
      await queryRunner.release();
    }
  }

  async upsertFlcCaseHistory(
    dto: UpsertFlcCaseHistoryDto,
    loginUserId: number,
  ) {
    return this.baseUpsert(this.flcCaseHistoryRepository, dto, loginUserId);
  }

  async upsertFlcObservationalFindings(
    dto: UpsertFlcObservationalFindingsDto,
    loginUserId: number,
  ) {
    return this.baseUpsert(this.flcObservationalRepository, dto, loginUserId);
  }

  async upsertFlcCharacteristics(
    dto: UpsertFlcCharacteristicsDto,
    loginUserId: number,
  ) {
    return this.baseUpsert(this.flcCharacteristicsRepository, dto, loginUserId);
  }

  async upsertFlcAssociatedSecondaryBehaviors(
    dto: UpsertFlcAssociatedSecondaryBehaviorsDto,
    loginUserId: number,
  ) {
    return this.baseUpsert(
      this.flcSecondaryBehaviorRepository,
      dto,
      loginUserId,
    );
  }

  async upsertFlcImpactFunctionalCommunication(
    dto: UpsertFlcImpactFunctionalCommunicationDto,
    loginUserId: number,
  ) {
    return this.baseUpsert(this.flcImpactRepository, dto, loginUserId);
  }

  async upsertFlcFormalInformalAssessmentsUsed(
    dto: UpsertFlcFormalInformalAssessmentsUsedDto,
    loginUserId: number,
  ) {
    return this.baseUpsert(this.flcFormalInformalRepository, dto, loginUserId);
  }

  async upsertFlcSeverityRating(
    dto: UpsertFlcSeverityRatingDto,
    loginUserId: number,
  ) {
    return this.baseUpsert(this.flcSeverityRepository, dto, loginUserId);
  }

  async upsertFlcClinicalImpression(
    dto: UpsertFlcClinicalImpressionDto,
    loginUserId: number,
  ) {
    return this.baseUpsert(this.flcClinicalRepository, dto, loginUserId);
  }

  async upsertFlcRecommendations(
    dto: UpsertFlcRecommendationsDto,
    loginUserId: number,
  ) {
    const queryRunner =
      this.flcRecommendationsRepository.manager.connection.createQueryRunner();

    await queryRunner.connect();
    await queryRunner.startTransaction();

    try {
      const { isSame } = await this.checkSameParentFormQR(
        queryRunner,
        dto.studentId,
        loginUserId,
        dto.parnetFormId,
      );

      let result;

      if (isSame) {
        // ✅ always use queryRunner
        result = await this.baseUpsert(
          queryRunner.manager.getRepository(FlcRecommendations),
          dto,
          loginUserId,
        );

        await queryRunner.manager.update(
          SlotBookingMaster,
          {
            student: { id: dto.studentId },
            user: { id: loginUserId },
            sessionType: 1,
          },
          { status: '1' },
        );

        await queryRunner.manager.update(
          TransferMapping,
          {
            student: { id: dto.studentId },
            toUser: { id: loginUserId },
            finalSubmit: '0',
          },
          {
            status: '1',
            finalSubmit: '1',
          },
        );
      } else {
        // ✅ still inside transaction
        result = await this.baseUpsert(
          queryRunner.manager.getRepository(FlcRecommendations),
          dto,
          loginUserId,
        );
      }

      await queryRunner.commitTransaction();
      return result;
    } catch (error: any) {
      await queryRunner.rollbackTransaction();
      throw new InternalServerErrorException(error.message);
    } finally {
      await queryRunner.release();
    }
  }

  async checkSameParentFormQR(
    queryRunner: QueryRunner,
    studentId: number,
    userId: number,
    parentFormId: number,
  ): Promise<{ isSame: boolean; lastId?: number }> {
    // 🔹 Latest record (DESC by formId)
    const lastEntry = await queryRunner.manager
      .createQueryBuilder()
      .select('fst.id', 'id')
      .addSelect('fst.formId', 'formId')
      .from('formsteptracking', 'fst')
      .where('fst.studentId = :studentId', { studentId })
      .andWhere('fst.createdBy = :userId', { userId })
      .orderBy('fst.formId', 'DESC')
      .limit(1)
      .getRawOne();

    if (!lastEntry) {
      return { isSame: false };
    }

    return {
      isSame: lastEntry.formId == parentFormId,
      // lastId: lastEntry.id,
    };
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

  async upsertVoiceRecommendations(
    dto: UpsertVoiceRecommendationsDto,
    loginUserId: number,
  ) {
    const queryRunner =
      this.voiceRecommendationsRepository.manager.connection.createQueryRunner();

    await queryRunner.connect();
    await queryRunner.startTransaction();

    try {
      const { isSame } = await this.checkSameParentFormQR(
        queryRunner,
        dto.studentId,
        loginUserId,
        dto.parnetFormId,
      );

      let result;

      if (isSame) {
        // ✅ always use queryRunner
        result = await this.baseUpsert(
          queryRunner.manager.getRepository(VoiceRecommendations),
          dto,
          loginUserId,
        );

        await queryRunner.manager.update(
          SlotBookingMaster,
          {
            student: { id: dto.studentId },
            user: { id: loginUserId },
            sessionType: 1,
          },
          { status: '1' },
        );

        await queryRunner.manager.update(
          TransferMapping,
          {
            student: { id: dto.studentId },
            toUser: { id: loginUserId },
            finalSubmit: '0',
          },
          {
            status: '1',
            finalSubmit: '1',
          },
        );
      } else {
        // ✅ still inside transaction
        result = await this.baseUpsert(
          queryRunner.manager.getRepository(VoiceRecommendations),
          dto,
          loginUserId,
        );
      }

      await queryRunner.commitTransaction();
      return result;
    } catch (error: any) {
      await queryRunner.rollbackTransaction();
      throw new InternalServerErrorException(error.message);
    } finally {
      await queryRunner.release();
    }
  }

  async upsertSsdRecommendations(
    dto: UpsertSsdRecommendationsDto,
    loginUserId: number,
  ) {
    const queryRunner =
      this.ssdRecommendationsRepository.manager.connection.createQueryRunner();

    await queryRunner.connect();
    await queryRunner.startTransaction();

    try {
      const { isSame } = await this.checkSameParentFormQR(
        queryRunner,
        dto.studentId,
        loginUserId,
        dto.parnetFormId,
      );

      let result;

      if (isSame) {
        // ✅ always use queryRunner
        result = await this.baseUpsert(
          queryRunner.manager.getRepository(SsdRecommendations),
          dto,
          loginUserId,
        );

        await queryRunner.manager.update(
          SlotBookingMaster,
          {
            student: { id: dto.studentId },
            user: { id: loginUserId },
            sessionType: 1,
          },
          { status: '1' },
        );

        await queryRunner.manager.update(
          TransferMapping,
          {
            student: { id: dto.studentId },
            toUser: { id: loginUserId },
            finalSubmit: '0',
          },
          {
            status: '1',
            finalSubmit: '1',
          },
        );
      } else {
        // ✅ still inside transaction
        result = await this.baseUpsert(
          queryRunner.manager.getRepository(SsdRecommendations),
          dto,
          loginUserId,
        );
      }

      await queryRunner.commitTransaction();
      return result;
    } catch (error: any) {
      await queryRunner.rollbackTransaction();
      throw new InternalServerErrorException(error.message);
    } finally {
      await queryRunner.release();
    }
  }

  async getAvailableSlots(
    studentId: number,
    userId: number,
    startDate: string,
    endDate: string,
  ) {
    const queryRunner = this.dataSource.createQueryRunner();
    await queryRunner.connect();

    try {
      // const result = await queryRunner.query(getAvailableSlotsQuery, [
      //   startDate,
      //   endDate,
      //   studentId,
      //   userId,
      //   studentId,
      //   userId,
      //   3,
      // ]);
      const result = await queryRunner.query(getAvailableSlotsQuery, [
        startDate, // 1 DATE_ADD
        userId, // CASE
        studentId, // CASE

        startDate, // LEFT JOIN DATE
        userId, // LEFT JOIN
        studentId, // LEFT JOIN

        startDate, // WHERE DATE
        endDate, // WHERE end
        3, // role filter

        startDate, // NOT EXISTS 1
        userId, // NOT EXISTS user

        startDate, // NOT EXISTS 2
        studentId, // NOT EXISTS student

        userId, // OR condition
        studentId, // OR condition

        startDate,
        startDate,
      ]);
      return this.formatSlotResponse(result);
    } finally {
      await queryRunner.release();
    }
  }

  async formatSlotResponse(data: any[]) {
    const result = {};

    for (const row of data) {
      const date = new Date(row.date).toISOString().split('T')[0];

      if (!result[date]) {
        result[date] = {
          date,
          dateSelected: false,
          availableCount: 0,
          slots: [],
        };
      }

      const isSelected = Number(row.selected) === 1;

      // push slot
      result[date].slots.push({
        slotId: Number(row.slotId),
        startTime: row.startTime,
        endTime: row.endTime,
        selected: isSelected,
      });

      // if any slot selected → dateSelected = true
      if (isSelected) {
        result[date].dateSelected = true;
      }

      // count only available (not selected)
      if (!isSelected) {
        result[date].availableCount++;
      }
    }

    return Object.values(result);
  }

  async upsertSsdCommunicationProfile(
    dto: UpsertSsdCommunicationProfileDto,
    loginUserId: number,
  ) {
    return this.baseUpsert(
      this.ssdCommunicationProfileRepository,
      dto,
      loginUserId,
    );
  }
  async upsertSsdSpeechPhonology(
    dto: UpsertSsdSpeechPhonologyDto,
    loginUserId: number,
  ) {
    return this.baseUpsert(this.ssdSpeechPhonologyRepository, dto, loginUserId);
  }

  async upsertSsdOralPeripheralMechanismExamination(
    dto: UpsertSsdOralPeripheralMechanismExaminationDto,
    loginUserId: number,
  ) {
    return this.baseUpsert(
      this.ssdOralPeripheralMechanismExaminationRepository,
      dto,
      loginUserId,
    );
  }

  async upsertSsdFormalInformalTools(
    dto: UpsertSsdFormalInformalToolsDto,
    loginUserId: number,
  ) {
    return this.baseUpsert(
      this.ssdFormalInformalToolsRepository,
      dto,
      loginUserId,
    );
  }

  async upsertSsdDiagnosticImpression(
    dto: UpsertSsdDiagnosticImpressionDto,
    loginUserId: number,
  ) {
    return this.baseUpsert(this.repo, dto, loginUserId);
  }
  async assignSlots(
    dto: AssignMultiSlotDto,
    loginUserId: number,
    loginUserSpecializationId: number,
  ) {
    const queryRunner = this.dataSource.createQueryRunner();

    await queryRunner.connect();
    await queryRunner.startTransaction();

    try {
      /* -------- VALIDATION -------- */

      const student = await this.studentRepository.findOne({
        where: { id: String(dto.studentId) },
      });
      if (!student) throw new BadRequestException('Student not found');

      const user = await this.userRepository.findOne({
        where: { id: String(dto.userId) },
      });
      if (!user) throw new BadRequestException('User not found');

      /* -------- GET ALL EXISTING ENTRIES -------- */

      const existingEntries = await this.slotBookingRepo.find({
        where: {
          student: { id: dto.studentId } as any,
          user: { id: dto.userId } as any,
          // sessionType: dto.sessionType,
        },
        order: { id: 'ASC' },
      });

      if (!existingEntries.length) {
        throw new BadRequestException('Mapping entry not found');
      }

      const baseEntry = existingEntries[0]; // first entry

      /* -------- DELETE OLD EXTRA ENTRIES -------- */

      // if (existingEntries.length > 1) {
      //   const idsToDelete = existingEntries.slice(1).map((e) => e.id);

      //   await queryRunner.manager.delete(SlotBookingMaster, idsToDelete);
      // }

      /* -------- FLATTEN ALL REQUEST SLOTS -------- */

      const allSlots: { slotId: number; bookingDate: string }[] = [];

      for (const booking of dto.bookings) {
        for (const slotId of booking.slotIds) {
          allSlots.push({
            slotId,
            bookingDate: booking.bookingDate,
          });
        }
      }

      if (!allSlots.length) {
        throw new BadRequestException('No slots provided');
      }

      //   VALIDATION
      if (allSlots.length > 1) {
        throw new BadRequestException(
          'Only one slot can be booked for Assessment',
        );
      }

      /* -------- UPSERT LOGIC -------- */
      const bookingsToSave: SlotBookingMaster[] = [];

      // If Seesion Book For Assessment
      if (dto.sessionType == 1) {
        // FIRST SLOT → UPDATE BASE ENTRY
        const first = allSlots[0];

        baseEntry.slot = { id: first.slotId } as any;
        baseEntry.bookingDate = first.bookingDate;
        baseEntry.notes = dto.notes ?? '';
        baseEntry.goal = dto.goal ?? '';
        baseEntry.subGoal = dto.subGoal ?? '';
        baseEntry.status = '2';
        baseEntry.sessionType = dto.sessionType;
        baseEntry.updatedBy = { id: loginUserId } as any;

        bookingsToSave.push(baseEntry);

        // REMAINING → CREATE NEW
        for (let i = 1; i < allSlots.length; i++) {
          const s = allSlots[i];

          const newEntry = this.slotBookingRepo.create({
            slot: { id: s.slotId } as any,
            user: { id: dto.userId } as any,
            student: { id: dto.studentId } as any,
            bookingDate: s.bookingDate,
            notes: dto.notes ?? '',
            goal: dto.goal ?? '',
            subGoal: dto.subGoal ?? '',
            status: '2',
            sessionType: dto.sessionType ?? 1,
            createdBy: { id: loginUserId } as any,
            fromSpecializationId: loginUserSpecializationId,
            toSpecializationId: dto.toSpecializationId,
          });

          bookingsToSave.push(newEntry);
        }

        /* -------- SAVE -------- */

        await queryRunner.manager.save(SlotBookingMaster, bookingsToSave);
      }

      if (dto.sessionType == 2) {
        const first = allSlots[0];

        const newEntry = this.slotBookingRepo.create({
          slot: { id: first.slotId } as any,
          user: { id: dto.userId } as any,
          student: { id: dto.studentId } as any,
          bookingDate: first.bookingDate,
          notes: dto.notes ?? '',
          goal: dto.goal ?? '',
          subGoal: dto.subGoal ?? '',
          status: '2',
          sessionType: dto.sessionType,
          createdBy: { id: loginUserId } as any,
          fromSpecializationId: loginUserSpecializationId,
          toSpecializationId: dto.toSpecializationId,
        });

        bookingsToSave.push(newEntry);
        // REMAINING → CREATE NEW
        for (let i = 1; i < allSlots.length; i++) {
          const s = allSlots[i];

          const newEntry = this.slotBookingRepo.create({
            slot: { id: s.slotId } as any,
            user: { id: dto.userId } as any,
            student: { id: dto.studentId } as any,
            bookingDate: s.bookingDate,
            notes: dto.notes ?? '',
            goal: dto.goal ?? '',
            subGoal: dto.subGoal ?? '',
            status: '2',
            sessionType: dto.sessionType ?? 1,
            createdBy: { id: loginUserId } as any,
            fromSpecializationId: loginUserSpecializationId,
            toSpecializationId: dto.toSpecializationId,
          });

          bookingsToSave.push(newEntry);
        }

        await queryRunner.manager.save(SlotBookingMaster, bookingsToSave);
      }
      await queryRunner.commitTransaction();

      return {
        success: true,
        message: 'Slots assigned successfully',
        total: bookingsToSave.length,
      };
    } catch (error: any) {
      await queryRunner.rollbackTransaction();

      console.error('Assign Slot Error:', error);

      throw new InternalServerErrorException(
        error?.message || 'Failed to assign slots',
      );
    } finally {
      await queryRunner.release();
    }
  }
}
