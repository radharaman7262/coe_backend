import { Module } from '@nestjs/common';
import { SpeechTherapistService } from './speech-therapist.service';
import { SpeechTherapistController } from './speech-therapist.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { GslBehavioralObservation } from './entities/gsl-behavioral-observation.entity';
import { GslCommunicationProfile } from './entities/gsl-communication-profile.entity';
import { GslAttentionImpulseControlActivityLevel } from './entities/gsl-attention-impulse-control-activity-level.entity';
import { GslSpeechVoiceOroMotorProfile } from './entities/gsl-speech-voice-oro-motor-profile.entity';
import { GslSensoryProfileObserved } from './entities/gsl-sensory-profile-observed.entity';
import { GslFormalToolUsed } from './entities/gsl-formal-tool-used.entity';
import { GslDiagnosticFormulation } from './entities/gsl-diagnostic-formulation.entity';
import { GslProvisionalDiagnosis } from './entities/gsl-provisional-diagnosis.entity';
import { GslRecommendations } from './entities/gsl-recommendations.entity';
import { CpCerebralPalsyHistory } from './entities/cp-cerebral-palsy-history.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      GslBehavioralObservation,
      GslCommunicationProfile,
      GslAttentionImpulseControlActivityLevel,
      GslSpeechVoiceOroMotorProfile,
      GslSensoryProfileObserved,
      GslFormalToolUsed,
      GslDiagnosticFormulation,
      GslProvisionalDiagnosis,
      GslRecommendations,
      CpCerebralPalsyHistory,
    ]),
  ],
  controllers: [SpeechTherapistController],
  providers: [SpeechTherapistService],
})
export class SpeechTherapistModule {}
