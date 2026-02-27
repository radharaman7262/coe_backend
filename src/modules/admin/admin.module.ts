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
  UserMaster,
  UserSpecializationMapping,
} from '../users/entities/user.entity';
import {
  SlotBookingMaster,
  SlotTimeMaster,
  TransferMapping,
} from '../slots/entities/slot.entity';
import { cache } from 'src/utils/cache';
import { EducatorMaster } from '../educator/entities/educator.entity';
import { SpecializationMaster } from '../roles/entities/role.entity';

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
      GradeMaster,
      EducatorMaster,
      SpecializationMaster,
      UserSpecializationMapping,
      TransferMapping,
    ]),
  ],
  controllers: [AdminController],
  providers: [AdminService, cache],
})
export class AdminModule {}
