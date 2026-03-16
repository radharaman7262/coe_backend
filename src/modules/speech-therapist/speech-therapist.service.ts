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
}
