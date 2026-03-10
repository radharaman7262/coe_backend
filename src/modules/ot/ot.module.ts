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
      TransferMapping,
    ]),
  ],
  controllers: [OtController],
  providers: [OtService],
})
export class OtModule {}
