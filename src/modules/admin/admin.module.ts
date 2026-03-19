import { Module } from '@nestjs/common';
import { AdminService } from './admin.service';
import { AdminController } from './admin.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import {
  GradeMaster,
  LanguageMaster,
  Student,
  StudentDocumentMapping,
} from '../students/entities/student.entity';
import {
  UserLanguageMapping,
  UserMaster,
  UserSpecializationMapping,
} from '../users/entities/user.entity';
import {
  SlotBookingMaster,
  SlotTimeMaster,
  TransferMapping,
} from '../slots/entities/slot.entity';

import { RoleMaster } from '../roles/entities/role.entity';
import { cache } from 'src/utils/cache';
import { SpecializationMaster } from '../roles/entities/role.entity';
import { EducatorMaster } from '../special-educator/entities/educator.entity';
import { CenterMaster } from '../center/entities/center.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      StudentDocumentMapping,
      Student,
      GradeMaster,
      LanguageMaster,
      UserMaster,
      SlotBookingMaster,
      SlotTimeMaster,
      EducatorMaster,
      UserLanguageMapping,
      UserSpecializationMapping,
      RoleMaster,
      TransferMapping,
      SpecializationMaster,
      CenterMaster,
    ]),
  ],
  controllers: [AdminController],
  providers: [AdminService, cache],
})
export class AdminModule {}
