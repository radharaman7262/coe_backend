import {
  BadRequestException,
  HttpException,
  HttpStatus,
  Injectable,
  InternalServerErrorException,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { UserMaster } from './entities/user.entity';
import { Repository } from 'typeorm';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { UserTypeMaster } from '../user-type/entities/user-type.entity';
import { RoleMaster } from '../roles/entities/role.entity';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(UserMaster)
    private readonly userRepository: Repository<UserMaster>,
    private readonly jwtService: JwtService,
    @InjectRepository(UserTypeMaster)
    private readonly userTypeMasterRepository: Repository<UserTypeMaster>,
    @InjectRepository(RoleMaster)
    private readonly roleMasterRepository: Repository<RoleMaster>,
  ) {}

  async login(email: string, password: string) {
    try {
      const user: any = await this.userRepository
        .createQueryBuilder('user')
        .innerJoinAndSelect('user.userType', 'utm')
        .innerJoinAndSelect('user.role', 'rm')
        .where('user.email = :email', { email })
        .getOne();
      if (!user) {
        throw new HttpException('User Not Found', HttpStatus.NOT_FOUND);
      }

      if (user.status !== 1 && user.status !== 3) {
        throw new HttpException('Inactive user', HttpStatus.UNAUTHORIZED);
      }
      if (!user.password) {
        throw new HttpException('Password not set', HttpStatus.UNAUTHORIZED);
      }

      const passwordStatus = await bcrypt.compare(password, user.password);
      if (!passwordStatus) {
        throw new HttpException('Invalid Credentials', HttpStatus.UNAUTHORIZED);
      }
      const assignedMenus = await this.userRepository.query(
        `SELECT rmm.roleId, rmm.menuId, mm.name menuName, mm.parentId,
          mm.menuLink,mm.menuIcon,mm.priority FROM rolemenumapping rmm
          INNER JOIN menumaster mm ON mm.id = rmm.menuId
          WHERE rmm.roleId = ? ORDER BY mm.priority, rmm.menuId ASC ; `,
        [user.role.id],
      );
      delete user.password;
      user.assignedMenus = assignedMenus ?? [];

      const token = this.jwtService.sign({
        id: user.id,
        email: user.email,
        roleId: user.role.id,
        userTypeId: user.userType.id,
      });

      return {
        token: token,
        Message: 'Login Successfully',
        data: user,
      };
    } catch (err) {
      if (err.status) {
        throw err;
      }
      throw new HttpException(err, HttpStatus.BAD_REQUEST);
    }
  }
}
