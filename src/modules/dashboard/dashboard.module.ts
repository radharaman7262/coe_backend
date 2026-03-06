import { Module } from '@nestjs/common';
import { DashboardService } from './dashboard.service';
import { DashboardController } from './dashboard.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UserMaster } from '../users/entities/user.entity';
import { CenterMaster } from '../center/entities/center.entity';
import { Student } from '../students/entities/student.entity';
import { SlotBookingMaster } from '../slots/entities/slot.entity';
import { Goals } from '../clinical-psychologist/entities/goals.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      UserMaster,
      CenterMaster,
      Student,
      SlotBookingMaster,
      Goals,
    ]),
  ],
  controllers: [DashboardController],
  providers: [DashboardService],
})
export class DashboardModule {}
