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
import { UserMaster } from '../users/entities/user.entity';
import {
  SlotBookingMaster,
  SlotTimeMaster,
} from '../slots/entities/slot.entity';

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
    ]),
  ],
  controllers: [AdminController],
  providers: [AdminService],
})
export class AdminModule {}
