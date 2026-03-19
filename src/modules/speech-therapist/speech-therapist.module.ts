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
import { ClpCleftLipPalateHistory } from './entities/clp-cleft-lip-palate-history.entity';
import { ClpDevelopmentalMilestones } from './entities/clp-developmental-milestones.entity';
import { ClpCommunicationProfileClp } from './entities/clp-communication-profile.entity';
import { ClpSpeechArticulation } from './entities/clp-speech-articulation.entity';
import { ClpResonanceVoice } from './entities/clp-resonance-voice.entity';
import { ClpOralPeripheralMechanismExam } from './entities/clp-oral-peripheral-mechanism-exam.entity';
import { ClpFormalInformalToolsUsed } from './entities/clp-formal-informal-tools-used.entity';
import { ClpDiagnosticImpression } from './entities/clp-diagnostic-impression.entity';
import { ClpRecommendations } from './entities/clp-recommendations.entity';
import { CpCommunicationProfile } from './entities/cp-communication-profile.entity';
import { CpSpeechMotorAssessment } from './entities/cp-speech-motor-assessment.entity';
import { CpOralPeripheralMechanismExam } from './entities/cp-oral-peripheral-mechanism-exam.entity';
import { CpAacAlternateModes } from './entities/cp-aac-alternate-modes.entity';
import { CpFormalInformalToolUsed } from './entities/cp-formal-informal-tool-used.entity';
import { CpDiagnosticImpression } from './entities/cp-diagnostic-impression.entity';
import { CpProvisionalDiagnosis } from './entities/cp-provisional-diagnosis.entity';
import { CpRecommendations } from './entities/cp-recommendations.entity';
import { VoiceCaseHistoryVoiceSpecific } from './entities/voice-case-history.entity';
import { VoiceBehavioralClinicalObservations } from './entities/voice-behavioral-clinical-observations.entity';
import { VoicePerceptionAnalysis } from './entities/voice-perception-analysis.entity';
import { VoiceAcousticAnalysis } from './entities/voice-acoustic-analysis.entity';
import { VoiceAerodynamicPhysiologicalAspects } from './entities/voice-aerodynamic-physiological-aspects.entity';
import { VoiceOralPeripheralMechanismExamination } from './entities/voice-oral-peripheral-mechanism-examination.entity';
import { VoiceImpactCommunicationPsychosocialFunctioning } from './entities/voice-impact-communication-psychosocial-functioning.entity';
import { VoiceFormalToolsUsed } from './entities/voice-formal-tools-used.entity';
import { VoiceDiagnosticImpression } from './entities/voice-diagnostic-impression.entity';
import { FlcCaseHistory } from './entities/flc-case-history.entity';
import { FlcObservationalFindingsAssessment } from './entities/flc-observational-findings.entity';
import { FlcCharacteristics } from './entities/flc-characteristics.entity';
import { FlcAssociatedSecondaryBehaviors } from './entities/flc-associated-secondary-behaviors.entity';
import { FlcImpactFunctionalCommunication } from './entities/flc-impact-functional-communication.entity';
import { FlcFormalInformalAssessmentsUsed } from './entities/flc-formal-informal-assessments-used.entity';
import { FlcSeverityRating } from './entities/flc-severity-rating.entity';
import { FlcClinicalImpression } from './entities/flc-clinical-impression.entity';
import { FlcRecommendations } from './entities/flc-recommendations.entity';
import { VoiceRecommendations } from './entities/voice-recommendations.entity';
import { SsdRecommendations } from './entities/ssd-recommendations.entity';
import { SsdCommunicationProfile } from './entities/ssd-communication-profile.entity';
import { SsdSpeechPhonology } from './entities/ssd-speech-phonology.entity';
import { SsdOralPeripheralMechanismExamination } from './entities/ssd-oral-peripheral-mechanism-examination.entity';
import { SsdFormalInformalTools } from './entities/ssd-formal-informal-tools.entity';
import { SsdDiagnosticImpression } from './entities/ssd-diagnostic-impression.entity';
import { Student } from '../students/entities/student.entity';
import { UserMaster } from '../users/entities/user.entity';
import {
  SlotBookingMaster,
  SlotTimeMaster,
} from '../slots/entities/slot.entity';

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
      ClpCleftLipPalateHistory,
      ClpDevelopmentalMilestones,
      ClpCommunicationProfileClp,
      ClpSpeechArticulation,
      ClpResonanceVoice,
      ClpOralPeripheralMechanismExam,
      ClpFormalInformalToolsUsed,
      ClpDiagnosticImpression,
      ClpRecommendations,
      CpCommunicationProfile,
      CpSpeechMotorAssessment,
      CpOralPeripheralMechanismExam,
      CpAacAlternateModes,
      CpFormalInformalToolUsed,
      CpDiagnosticImpression,
      CpProvisionalDiagnosis,
      CpRecommendations,
      VoiceCaseHistoryVoiceSpecific,
      VoiceBehavioralClinicalObservations,
      VoicePerceptionAnalysis,
      VoiceAcousticAnalysis,
      VoiceAerodynamicPhysiologicalAspects,
      VoiceOralPeripheralMechanismExamination,
      VoiceImpactCommunicationPsychosocialFunctioning,
      VoiceFormalToolsUsed,
      VoiceDiagnosticImpression,
      FlcCaseHistory,
      FlcObservationalFindingsAssessment,
      FlcCharacteristics,
      FlcAssociatedSecondaryBehaviors,
      FlcImpactFunctionalCommunication,
      FlcFormalInformalAssessmentsUsed,
      FlcSeverityRating,
      FlcClinicalImpression,
      FlcRecommendations,
      VoiceRecommendations,
      SsdRecommendations,
      SsdCommunicationProfile,
      SsdSpeechPhonology,
      SsdOralPeripheralMechanismExamination,
      SsdFormalInformalTools,
      SsdDiagnosticImpression,
      UserMaster,
      Student,
      SlotTimeMaster,
      SlotBookingMaster,
    ]),
  ],
  controllers: [SpeechTherapistController],
  providers: [SpeechTherapistService],
})
export class SpeechTherapistModule {}
