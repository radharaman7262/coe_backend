import { Module } from '@nestjs/common';
import { UserTypeService } from './user-type.service';
import { UserTypeController } from './user-type.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UserTypeMaster } from './entities/user-type.entity';
import { AccessControlModule } from '../auth/access-control/access-control.module';
import { AuthService } from '../auth/access-control/AuthServiceAuthGuard';
import { JwtDatabaseAuthGuard } from '../auth/access-control/JwtDatabaseAuthGuard';
import { UserMaster } from '../users/entities/user.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([UserTypeMaster, UserMaster]),
    AccessControlModule,
  ],

  controllers: [UserTypeController],
  providers: [UserTypeService, AuthService, JwtDatabaseAuthGuard],
})
export class UserTypeModule {}
