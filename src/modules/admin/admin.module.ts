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
import { EducatorMaster } from '../educator/entities/educator.entity';
import { RoleMaster } from '../roles/entities/role.entity';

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
    ]),
  ],
  controllers: [AdminController],
  providers: [AdminService],
})
export class AdminModule {}
