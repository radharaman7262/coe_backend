import { Module } from '@nestjs/common';
import { CenterService } from './center.service';
import { CenterController } from './center.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CenterMaster } from './entities/center.entity';
import {
  UserMaster,
  UserSpecializationMapping,
} from '../users/entities/user.entity';
import {
  RoleMaster,
  SpecializationMaster,
} from '../roles/entities/role.entity';
import { EducatorMaster } from '../special-educator/entities/educator.entity';
import { UserMasterHistory } from '../users/entities/usermasterhistory.entity';
import { SlotBookingMaster } from '../slots/entities/slot.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      CenterMaster,
      UserMaster,
      SpecializationMaster,
      UserSpecializationMapping,
      RoleMaster,
      EducatorMaster,
      UserMasterHistory,
      SlotBookingMaster,
    ]),
  ],
  controllers: [CenterController],
  providers: [CenterService],
})
export class CenterModule {}
