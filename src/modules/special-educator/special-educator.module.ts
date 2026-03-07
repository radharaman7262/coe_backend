import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { SpecialEducatorService } from './special-educator.service';
import { SpecialEducatorController } from './special-educator.controller';

import { SecLanguageReceptive } from './entities/sec-language-receptive.entity';
import { SecLanguageExpressive } from './entities/sec-language-expressive.entity';

import { SecWriting } from './entities/sec-writing.entity';
import { SecFunctionalReading } from './entities/sec-functional-reading.entity';
import { SecReadingSkills } from './entities/sec-reading-skills.entity';
import { SecMathematicalSkills } from './entities/sec-mathematical-skills.entity';
import {
  SlotBookingMaster,
  TransferMapping,
} from '../slots/entities/slot.entity';
import { SecVisualPerception } from './entities/sec-visual-perception.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      SecLanguageReceptive,
      SecLanguageExpressive,
      SecVisualPerception,
      SecWriting,
      SecFunctionalReading,
      SecReadingSkills,
      SecMathematicalSkills,
      SlotBookingMaster,
      TransferMapping,
    ]),
  ],
  controllers: [SpecialEducatorController],
  providers: [SpecialEducatorService],
})
export class SpecialEducatorModule {}
