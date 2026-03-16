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
}
