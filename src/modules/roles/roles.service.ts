import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { CreateRoleDto } from './dto/create-role.dto';
import { UpdateRoleDto } from './dto/update-role.dto';
import { RoleMaster } from './entities/role.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { UserTypeMaster } from '../user-type/entities/user-type.entity';
import { Not, Repository } from 'typeorm';

@Injectable()
export class RolesService {
  constructor(
    @InjectRepository(RoleMaster)
    private readonly roleMasterRepository: Repository<RoleMaster>,
  ) {}

  async findAll() {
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
        .getRawMany();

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
}
