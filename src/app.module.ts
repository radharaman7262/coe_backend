import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { ServeStaticModule } from '@nestjs/serve-static';
import { TypeOrmModule } from '@nestjs/typeorm';
import { join } from 'path';
import { envList } from './constants/constants';
import { toBool } from './utils/utils';
import { JwtModule, JwtModuleOptions } from '@nestjs/jwt';
import { RolesModule } from './modules/roles/roles.module';
import { UserTypeModule } from './modules/user-type/user-type.module';
import { UsersModule } from './modules/users/users.module';
import { MenuModule } from './modules/menu/menu.module';
import { RoleMenuMapping } from './modules/role-menu-mapping/entities/role-menu-mapping.entity';
import { RoleMenuMappingModule } from './modules/role-menu-mapping/role-menu-mapping.module';
import { DashboardModule } from './modules/dashboard/dashboard.module';
import { StudentsModule } from './modules/students/students.module';
import { CenterModule } from './modules/center/center.module';

import { SlotsModule } from './modules/slots/slots.module';
import { ClinicalPsychologistModule } from './modules/clinical-psychologist/clinical-psychologist.module';
import { AdminModule } from './modules/admin/admin.module';
import { CacheModule } from '@nestjs/cache-manager';
import { SpecialEducatorModule } from './modules/special-educator/special-educator.module';
import { SpeechTherapistModule } from './modules/speech-therapist/speech-therapist.module';
import { OtModule } from './modules/ot/ot.module';
import * as redisStore from 'cache-manager-redis-store';

@Module({
  imports: [
    ServeStaticModule.forRoot({
      rootPath: join(__dirname, '..', '../uploads'),
    }),
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: envList,
    }),
    CacheModule.register({
      isGlobal: true,
      store: redisStore,
      host: process.env.REDIS_HOST,
      port: process.env.REDIS_PORT,
      ttl: parseInt(process.env.REDIS_TTL, 10),
    }),
    JwtModule.registerAsync({
      global: true, // 👈 Makes it available everywhere without re-import
      inject: [ConfigService],
      useFactory: (config: ConfigService): JwtModuleOptions => ({
        secret: config.get<string>('JWT_SECRETKEY'),
        signOptions: {
          // expiresIn: config.get('JWT_EXPIRESIN'),
          expiresIn: Number(config.get('JWT_EXPIRESIN')),
        },
      }),
    }),
    TypeOrmModule.forRoot({
      type: 'mysql',
      host: process.env['TYPEORM_DB_HOST'],
      port: parseInt(process.env['TYPEORM_DB_PORT']),
      username: process.env['TYPEORM_DB_USERNAME'],
      password: process.env['TYPEORM_DB_PASSWORD'],
      database: process.env['TYPEORM_DB_DATABASE'],
      entities: [__dirname + '/entities/*.{ts,js}'],
      synchronize: toBool(process.env['TYPEORM_DB_SYNCHRONIZE']),
      subscribers: [join(__dirname, '**/**.subscriber{.ts,.js}')],
      logging: true,
      autoLoadEntities: true,
    }),
    AdminModule,
    CenterModule,
    ClinicalPsychologistModule,
    DashboardModule,
    MenuModule,
    RoleMenuMappingModule,
    DashboardModule,
    StudentsModule,
    CenterModule,
    RolesModule,
    SlotsModule,
    SpecialEducatorModule,
    StudentsModule,
    UserTypeModule,
    UsersModule,
    SpeechTherapistModule,
    OtModule,
  ],
  providers: [],
})
export class AppModule {}
