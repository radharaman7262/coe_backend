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
import { CreateUserDto } from './dto/create-user.dto';
import { UserTypeMaster } from '../user-type/entities/user-type.entity';
import { RoleMaster } from '../roles/entities/role.entity';
import { CommunicationTemplateMaster } from './entities/communication-template-master.entity';

import {
  CommunicationName,
  CommunicationType,
  Status,
  StatusType,
} from 'src/utils/enums';
import * as nodemailer from 'nodemailer';
import { decrypt, encrypt } from 'src/utils/encryption';

import { calculateOffset } from 'src/utils/utils';

import * as crypto from 'crypto';
import * as jwt from 'jsonwebtoken';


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
      const user = await this.userRepository
      return user;
    } catch (err) {
      if (err.status) {
        throw err;
      }
      throw new HttpException(err, HttpStatus.BAD_REQUEST);
    }
  }

  
}
