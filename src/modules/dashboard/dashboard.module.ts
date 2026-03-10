import { Module } from '@nestjs/common';
import { DashboardService } from './dashboard.service';
import { DashboardController } from './dashboard.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UserMaster } from '../users/entities/user.entity';
import { CenterMaster } from '../center/entities/center.entity';
import { Student } from '../students/entities/student.entity';
import {
  SlotBookingMaster,
  TransferMapping,
} from '../slots/entities/slot.entity';
import { Goals } from '../clinical-psychologist/entities/goals.entity';
import { SpecializationMaster } from '../roles/entities/role.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      UserMaster,
      CenterMaster,
      Student,
      SlotBookingMaster,
      Goals,
      SpecializationMaster,
      TransferMapping,
    ]),
  ],
  controllers: [DashboardController],
  providers: [DashboardService],
})
export class DashboardModule {}
