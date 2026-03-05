import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { SpecialEducatorService } from './special-educator.service';
import { SpecialEducatorController } from './special-educator.controller';

import { SecLanguageReceptive } from './entities/sec-language-receptive.entity';

@Module({
  imports: [TypeOrmModule.forFeature([SecLanguageReceptive])],
  controllers: [SpecialEducatorController],
  providers: [SpecialEducatorService],
})
export class SpecialEducatorModule {}
