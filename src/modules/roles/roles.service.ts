import {
  BadRequestException,
  HttpException,
  HttpStatus,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { CreateRoleDto } from './dto/create-role.dto';
import { UpdateRoleDto } from './dto/update-role.dto';
import { RoleMaster, SpecializationMaster } from './entities/role.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { UserTypeMaster } from '../user-type/entities/user-type.entity';
import { In, Not, Repository } from 'typeorm';
import { UserMaster } from '../users/entities/user.entity';

@Injectable()
export class RolesService {
  constructor(
    @InjectRepository(RoleMaster)
    private readonly roleMasterRepository: Repository<RoleMaster>,
    @InjectRepository(SpecializationMaster)
    private readonly specializationMasterRepository: Repository<SpecializationMaster>,
    @InjectRepository(UserMaster)
    private readonly userMasterRepository: Repository<UserMaster>,
  ) {}

  async findAll(userId: string) {
    try {
      // ✅ get user with role
      const user = await this.userMasterRepository.findOne({
        where: { id: userId },
        relations: ['role'],
      });
      const qb = this.roleMasterRepository
        .createQueryBuilder('r')
        .innerJoin('r.userType', 'ut')
        .select([
          'r.id AS id',
          'r.name AS roleName',
          'ut.id AS userTypeId',
          'ut.name AS userTypeName',
          'r.createdAt AS createdAt',
          'r.status AS status',
        ])
        .where('r.status IN (0,1)');

      // ✅ condition
      if (+user?.role?.id == 2) {
        qb.andWhere('r.id = :roleId', { roleId: 3 });
      }

      const result = await qb.getRawMany();

      return result;

      return result;
    } catch (err) {
      if (err.status) throw err;
      throw new HttpException(err.message || err, HttpStatus.BAD_REQUEST);
    }
  }

  async findOne(id: string) {
    try {
      const result = await this.roleMasterRepository
        .createQueryBuilder('r')
        .innerJoin('r.userType', 'ut')
        .select([
          'r.id AS id',
          'r.name AS roleName',
          'ut.id AS userTypeId',
          'ut.name AS userTypeName',
          'r.createdAt AS createdAt',
          'r.status AS status',
        ])
        .where('r.id = :id', { id })
        .getRawOne();

      return result;
    } catch (err) {
      if (err.status) throw err;
      throw new HttpException(err.message || err, HttpStatus.BAD_REQUEST);
    }
  }

  async create(createRoleDto: CreateRoleDto, uid: any) {
    try {
      const existingRole = await this.roleMasterRepository.findOne({
        where: { name: createRoleDto.name },
      });

      if (existingRole) {
        throw new HttpException(
          'Role is already exists',
          HttpStatus.BAD_REQUEST,
        );
      }

      const roleInstance = this.roleMasterRepository.create(createRoleDto);
      roleInstance.userType = { id: createRoleDto.userTypeId } as any;
      roleInstance.createdBy = uid;
      await this.roleMasterRepository.save(roleInstance);
      return 'Role created successfully';
    } catch (err) {
      if (err.status) {
        throw err;
      }
      throw new HttpException(err, HttpStatus.BAD_REQUEST);
    }
  }

  async update(roleId: string, updateRoleDto: UpdateRoleDto, uid: any) {
    try {
      const role = await this.roleMasterRepository.findOne({
        where: { id: roleId },
      });

      if (!role) {
        throw new HttpException('No Role Found', HttpStatus.NOT_FOUND);
      }
      const roleDetails = await this.roleMasterRepository.findOne({
        where: {
          id: Not(roleId),
          name: updateRoleDto.name,
        },
      });

      if (roleDetails) {
        throw new HttpException(
          'A Role with same details already exists.',
          HttpStatus.BAD_REQUEST,
        );
      }

      role.name = updateRoleDto.name ?? role.name;
      role.userType = { id: updateRoleDto.userTypeId } as any;
      role.updatedBy = uid;

      await this.roleMasterRepository.save(role);

      return 'Updated Successfully';
    } catch (err) {
      if (err.status) {
        throw err;
      }
      throw new HttpException(err, HttpStatus.BAD_REQUEST);
    }
  }

  async remove(id: string) {
    try {
      const role = await this.roleMasterRepository.findOneBy({ id });
      if (!role) {
        throw new NotFoundException('This role is not found.');
      }
      await this.roleMasterRepository.delete(id);
      return role;
    } catch (error) {
      if (error instanceof HttpException) {
        throw error;
      }
      throw new BadRequestException(error);
    }
  }

  async updateStatus(id: string, status: number, uid: any) {
    try {
      if (![0, 1].includes(status)) {
        throw new BadRequestException('Invalid status value.');
      }

      const role = await this.roleMasterRepository.findOneBy({ id });

      if (!role) {
        throw new NotFoundException('Role not found.');
      }

      if (role.status === status) {
        throw new BadRequestException(
          status === 1 ? 'Role already enabled.' : 'Role already disabled.',
        );
      }

      role.status = status;
      role.updatedBy = uid;

      await this.roleMasterRepository.save(role);
      return role;
    } catch (error) {
      if (error instanceof HttpException) {
        throw error;
      }
      throw new BadRequestException(error);
    }
  }

  async specializationByRoleId(roleId: string, uid: string) {
    try {
      // ✅ get user with userType
      const user = await this.userMasterRepository.findOne({
        where: { id: uid },
        relations: ['userType'],
      });

      let specialization;

      // condition for userType = 2
      if (+user?.userType?.id == 2) {
        // specialization = await this.specializationMasterRepository.find({
        //   where: { id: '1' },
        // });
        specialization = await this.specializationMasterRepository.find({
          where: {
            id: Not(In([8])),
          },
        });
      } else {
        specialization = await this.specializationMasterRepository.find({
          where: {
            role: { id: roleId },
          },
        });
      }

      return specialization;
    } catch (error) {
      if (error instanceof HttpException) {
        throw error;
      }
      throw new BadRequestException(error);
    }
  }
}
