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
import { TransferMapping } from '../slots/entities/slot.entity';
import { OtEndurance } from './entities/ot-endurance.entity';
import { OtReflexes } from './entities/ot-reflexes.entity';
import { OtFineMotorSkills } from './entities/ot-fine-motor-skills.entity';
import { OtGraspDevelopment } from './entities/ot-grasp-development.entity';
import { OtInHandManipulation } from './entities/ot-in-hand-manipulation.entity';
import { OtCoordination } from './entities/ot-coordination.entity';
import { UserSpecializationMapping } from '../users/entities/user.entity';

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
    ]),
  ],
  controllers: [OtController],
  providers: [OtService],
})
export class OtModule {}
