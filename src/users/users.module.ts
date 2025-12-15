import { HttpModule, Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UsersService } from './users.service';
import { UsersController } from './users.controller';
import { UserMaster } from './entities/user.entity';
import { PassportModule } from '@nestjs/passport';
import { ConfigModule } from '@nestjs/config';
import { JwtModule } from '@nestjs/jwt';
import { AccessControlModule } from '../auth/access-control/access-control.module';
import { JwtStrategy } from '../auth/access-control/jwt.strategy';
import { UserTypeMaster } from '../user-type/entities/user-type.entity';
import { RoleMaster } from '../roles/entities/role.entity';
import { CommunicationTemplateMaster } from './entities/communication-template-master.entity';
import { UserSubjectMapping } from '../teacher/entities/userSubjectGradeMapping.entity';
import { UserRegionSchoolMapping } from './entities/user-region-school-mapping.entity';
import { UserProjectMapping } from '../teacher/entities/userProjectMapping.entity';
import { ProjectTypeMaster } from '../roles/entities/projectTypeMaster.entity';
import { GradeMaster } from '../teacher/entities/grademaster.entity';
import { ProjectMaster } from '../roles/entities/projectMaster.entity';
import { AuthService } from '../auth/access-control/AuthServiceAuthGuard';
import { JwtDatabaseAuthGuard } from '../auth/access-control/JwtDatabaseAuthGuard';
import { RegionMaster } from '../teacher/entities/regionmaster.entity';
import { EmailNotificationService } from 'src/modules/email-notification/email-notification.service';
import { TransferHistory } from '../reviewer/entities/transfer-history.entity';
import { TeacherQualification } from '../teacher/entities/teacherqualification.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      UserMaster,
      UserTypeMaster,
      RoleMaster,
      CommunicationTemplateMaster,
      UserSubjectMapping,
      UserRegionSchoolMapping,
      UserProjectMapping,
      GradeMaster,
      ProjectMaster,
      RegionMaster,
      TransferHistory,
      TeacherQualification,
    ]),
    HttpModule,
    PassportModule,
    ConfigModule.forRoot(),
    JwtModule.register({
      secret: process.env['JWT_SECRETKEY'],
      signOptions: { expiresIn: process.env['JWT_EXPIRESIN'] },
    }),
    AccessControlModule,
  ],
  controllers: [UsersController],
  providers: [
    UsersService,
    JwtStrategy,
    AuthService,
    JwtDatabaseAuthGuard,
    EmailNotificationService,
  ],
  exports: [UsersService],
})
export class UsersModule {}
