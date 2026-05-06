import { Module } from '@nestjs/common';
import { OtService } from './ot.service';
import { OtController } from './ot.controller';
import { OtChiefComplaintsObservations } from './entities/ot-chief-complaints-observations.entity';
import { TypeOrmModule } from '@nestjs/typeorm';
import { OtChiefComplaintDetailAnalysis } from './entities/ot-chief-complaint-detail-analysis.entity';
import { OtGrossMotorSkills } from './entities/ot-gross-motor-skills.entity';
import { OtMuscleTone } from './entities/ot-muscle-tone.entity';
import { OtMuscleStrength } from './entities/ot-muscle-strength.entity';
import { OtRom } from './entities/ot-rom.entity';
import { OtBalance } from './entities/ot-balance.entity';
import { OtSpeedAgility } from './entities/ot-speed-agility.entity';
import {
  SlotBookingMaster,
  SlotGoalMapping,
  TransferMapping,
} from '../slots/entities/slot.entity';
import { OtEndurance } from './entities/ot-endurance.entity';
import { OtReflexes } from './entities/ot-reflexes.entity';
import { OtFineMotorSkills } from './entities/ot-fine-motor-skills.entity';
import { OtGraspDevelopment } from './entities/ot-grasp-development.entity';
import { OtInHandManipulation } from './entities/ot-in-hand-manipulation.entity';
import { OtCoordination } from './entities/ot-coordination.entity';
import { UserSpecializationMapping } from '../users/entities/user.entity';
import { OtNonEquilibriumTests } from './entities/ot-non-equilibrium-tests.entity';
import { OtEquilibriumTests } from './entities/ot-equilibrium-tests.entity';
import { OtCognitivePerceptualSkills } from './entities/ot-cognitive-perceptual-skills.entity';
import { OtCognitiveSkillsAssessmentChecklist } from './entities/ot-cognitive-skills-assessment-checklist.entity';
import { LevelMaster } from '../admin/entities/level.entity';
import { DurationMaster } from '../admin/entities/duration.entity';
import { OtPerceptualSkillsAssessmentChecklist } from './entities/ot-perceptual-skills-assessment-checklist.entity';
import { OtCommunicationSkills } from './dto/ot-communication-skills.entity';
import { OtEmotionalAwarenessExpression } from './entities/ot-emotional-awareness-expression.entity';
import { OtSelfRegulationCoping } from './entities/ot-self-regulation-coping.entity';
import { OtBehavior } from '../special-educator/entities/ot-behavior.entity';
import { OtSocialSkills } from './entities/ot-social-skills.entity';
import { Goals } from '../clinical-psychologist/entities/goals.entity';
import { SubGoals } from '../clinical-psychologist/entities/subgoals.entity';
import { OtActivitiesOfDailyLiving } from './entities/ot-activities-of-daily-living.entity';
import { OtAssistiveDevices } from './entities/ot-assistive-devices.entity';
import { OtClassroomBehaviour } from './entities/ot-classroom-behaviour.entity';
import { OtPlaySkills } from './entities/ot-play-skills.entity';
import {
  OtAuditoryProcessing,
  OtBehavioralOutcomes,
  OtBehavioralOutcomesEmotions,
  OtEmotionalSensoryResponses,
  OtEnduranceToneProcessing,
  OtModulationBodyPosition,
  OtModulationMovementActivity,
  OtModulationSensoryEmotional,
  OtModulationVisualEmotional,
  OtMultisensoryProcessing,
  OtOralSensoryProcessing,
  OtSensoryProcessing,
  OtTouchProcessing,
  OtVestibularProcessing,
  OtVisualProcessing,
} from './entities/ot-sensory-processing.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      OtChiefComplaintsObservations,
      OtChiefComplaintDetailAnalysis,
      OtGrossMotorSkills,
      OtMuscleTone,
      OtMuscleStrength,
      OtRom,
      OtBalance,
      OtSpeedAgility,
      OtEndurance,
      TransferMapping,
      OtReflexes,
      OtFineMotorSkills,
      OtGraspDevelopment,
      OtInHandManipulation,
      OtCoordination,
      UserSpecializationMapping,
      OtNonEquilibriumTests,
      OtEquilibriumTests,
      OtSensoryProcessing,
      OtCognitivePerceptualSkills,
      OtCognitiveSkillsAssessmentChecklist,
      LevelMaster,
      DurationMaster,
      OtPerceptualSkillsAssessmentChecklist,
      OtCommunicationSkills,
      OtEmotionalAwarenessExpression,
      OtSelfRegulationCoping,
      OtBehavior,
      OtSocialSkills,
      Goals,
      SubGoals,
      OtActivitiesOfDailyLiving,
      OtAssistiveDevices,
      OtClassroomBehaviour,
      SlotGoalMapping,
      SlotBookingMaster,
      OtPlaySkills,
      OtAuditoryProcessing,
      OtVisualProcessing,
      OtVestibularProcessing,
      OtTouchProcessing,
      OtMultisensoryProcessing,
      OtOralSensoryProcessing,
      OtEnduranceToneProcessing,
      OtModulationBodyPosition,
      OtModulationMovementActivity,
      OtModulationSensoryEmotional,
      OtModulationVisualEmotional,
      OtEmotionalSensoryResponses,
      OtBehavioralOutcomes,
      OtBehavioralOutcomesEmotions,
    ]),
  ],
  controllers: [OtController],
  providers: [OtService],
})
export class OtModule {}
