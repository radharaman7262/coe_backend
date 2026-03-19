import { Module } from '@nestjs/common';
import { StudentsService } from './students.service';
import { StudentsController } from './students.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Goals } from '../clinical-psychologist/entities/goals.entity';
import {
  SlotBookingMaster,
  SlotGoalMapping,
  TransferMapping,
} from '../slots/entities/slot.entity';
import { Student } from './entities/student.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      Goals,
      SlotBookingMaster,
      SlotGoalMapping,
      Student,
      TransferMapping,
    ]),
  ],
  controllers: [StudentsController],
  providers: [StudentsService],
})
export class StudentsModule {}
