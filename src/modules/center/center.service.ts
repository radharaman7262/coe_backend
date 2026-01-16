import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { CreateCenterDto } from './dto/create-center.dto';
import { UpdateCenterDto } from './dto/update-center.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Connection, Repository } from 'typeorm';
import { CenterMaster } from './entities/center.entity';
import { CreateCenterAdminDto } from './dto/create-center-admin.dto';
import {
  UserMaster,
  UserSpecializationMapping,
} from '../users/entities/user.entity';
import * as bcrypt from 'bcrypt';
import { RoleMaster } from '../roles/entities/role.entity';

@Injectable()
export class CenterService {
  constructor(
    @InjectRepository(CenterMaster)
    private readonly centerMasterRepository: Repository<CenterMaster>,
    @InjectRepository(UserMaster)
    private readonly userMasterRepository: Repository<UserMaster>,
    @InjectRepository(UserSpecializationMapping)
    private readonly userSpecializationMappingRepository: Repository<UserSpecializationMapping>,
    private connection: Connection,
  ) {}

  async create(uid: any, createCenterDto: CreateCenterDto) {
    try {
      const existingCenter = await this.centerMasterRepository.findOne({
        where: { name: createCenterDto.name },
      });

      if (existingCenter) {
        throw new HttpException(
          `${createCenterDto.name} already exists !`,
          HttpStatus.BAD_REQUEST,
        );
      }

      const centerInstance =
        this.centerMasterRepository.create(createCenterDto);
      centerInstance.name = createCenterDto.name;
      centerInstance.address = createCenterDto.address;
      centerInstance.phone = createCenterDto.phone;
      centerInstance.user = {
        id:
          createCenterDto.adminId && createCenterDto.adminId.trim() !== ''
            ? createCenterDto.adminId
            : null,
      } as any;
      centerInstance.createdBy = uid;
      await this.centerMasterRepository.save(centerInstance);
      return 'Center created successfully';
    } catch (err) {
      if (err.status) {
        throw err;
      }
      throw new HttpException(err, HttpStatus.BAD_REQUEST);
    }
  }

  async centerAdmin(uid: any, createCenterAdminDto: CreateCenterAdminDto) {
    const queryRunner = this.connection.createQueryRunner();

    await queryRunner.connect();
    await queryRunner.startTransaction();

    try {
      //  Check existing user by email
      const existingCenterAdmin = await queryRunner.manager.findOne(
        UserMaster,
        {
          where: { email: createCenterAdminDto.email },
        },
      );

      if (existingCenterAdmin) {
        throw new HttpException(
          `${createCenterAdminDto.email} already exists!`,
          HttpStatus.BAD_REQUEST,
        );
      }
      // Get UserTypeId
      const role = await queryRunner.manager.findOne(RoleMaster, {
        where: { id: createCenterAdminDto.roleId },
        relations: ['userType'],
      });

      //  Generate random 8-character password
      const randomPassword = Math.random().toString(36).slice(-8);

      //  Hash password
      const hashedPassword = await bcrypt.hash(randomPassword, 10);

      //  Save user in usermaster
      const user = queryRunner.manager.create(UserMaster, {
        firstName: createCenterAdminDto.firstName,
        lastName: createCenterAdminDto.lastName,
        phone: createCenterAdminDto.phone,
        email: createCenterAdminDto.email,
        role: { id: createCenterAdminDto.roleId } as any,
        userType: { id: role.userType.id } as any,
        password: hashedPassword,
        createdBy: uid,
      });

      const savedUser = await queryRunner.manager.save(UserMaster, user);

      // Save specialization mapping
      if (createCenterAdminDto.specialization?.length) {
        const specializationEntities = createCenterAdminDto.specialization.map(
          (item) =>
            queryRunner.manager.create(UserSpecializationMapping, {
              user: { id: savedUser.id } as any,
              specialization: { id: item.id } as any,
              createdBy: uid,
            }),
        );

        await queryRunner.manager.save(
          UserSpecializationMapping,
          specializationEntities,
        );
      }

      //  Center mapping validation & update
      if (createCenterAdminDto.centerId) {
        const center: any = await queryRunner.manager.findOne(CenterMaster, {
          where: { id: createCenterAdminDto.centerId },
          relations: ['user'],
        });

        if (!center) {
          throw new HttpException('Center not found', HttpStatus.BAD_REQUEST);
        }
        if (center.user) {
          throw new HttpException(
            'Center already mapped with another admin',
            HttpStatus.BAD_REQUEST,
          );
        }

        center.user = { id: savedUser.id } as any;
        center.updatedBy = uid;

        await queryRunner.manager.save(CenterMaster, center);
      }

      //------------------- Send Email Will be implement is Pending for development----------------------------------

      // Commit transaction
      await queryRunner.commitTransaction();

      return {
        message: 'Center admin created successfully',
        tempPassword: randomPassword, // send via email/SMS
      };
    } catch (err) {
      // Rollback on error
      await queryRunner.rollbackTransaction();

      if (err.status) {
        throw err;
      }

      throw new HttpException(
        err.message || 'Something went wrong',
        HttpStatus.BAD_REQUEST,
      );
    } finally {
      await queryRunner.release();
    }
  }
}
