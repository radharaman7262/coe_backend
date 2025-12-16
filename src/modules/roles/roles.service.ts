import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { CreateRoleDto } from './dto/create-role.dto';
import { UpdateRoleDto } from './dto/update-role.dto';
import { RoleMaster } from './entities/role.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { UserTypeMaster } from '../user-type/entities/user-type.entity';
import { Repository } from 'typeorm';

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
}
