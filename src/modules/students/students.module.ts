import { Module } from '@nestjs/common';
import { StudentsService } from './students.service';
import { StudentsController } from './students.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Goals } from '../clinical-psychologist/entities/goals.entity';
import {
  SlotBookingMaster,
  SlotGoalMapping,
} from '../slots/entities/slot.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([Goals, SlotBookingMaster, SlotGoalMapping]),
  ],
  controllers: [StudentsController],
  providers: [StudentsService],
})
export class StudentsModule {}
