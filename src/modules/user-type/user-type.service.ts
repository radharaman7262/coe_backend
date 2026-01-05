import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { CreateUserTypeDto } from './dto/create-user-type.dto';
import { UpdateUserTypeDto } from './dto/update-user-type.dto';
import { UserTypeMaster } from './entities/user-type.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { calculateOffset } from 'src/utils/utils';
import { StatusDto } from './dto/create-user-type.dto';

@Injectable()
export class UserTypeService {
  constructor(
    @InjectRepository(UserTypeMaster)
    private readonly userTypeMasterRepository: Repository<UserTypeMaster>,
  ) {}

  

  async findAll(page: number, limit: number) {
    const offset = (page - 1) * limit;

    const [results, totalCount] =
      await this.userTypeMasterRepository.findAndCount({
        skip: offset,
        take: limit,
        order: { id: 'ASC' },
        select: ['id', 'name', 'status', 'createdAt'],
      });

    return {
      results,
      page: page,
      limit: limit,
      totalCount,
    };
  }

  async findOne(userTypeId: string) {
    try {
      const userType = await this.userTypeMasterRepository.findOne({
        where: { id: userTypeId },
        select: ['id', 'name', 'status', 'createdAt'],
      });

      if (!userType) {
        throw new HttpException('User Type not found', HttpStatus.NOT_FOUND);
      }

      return userType;
    } catch (err) {
      if (err.status) throw err;
      throw new HttpException(err.message || err, HttpStatus.BAD_REQUEST);
    }
  }

  async create(createUserTypeDto: CreateUserTypeDto, user: any) {
    try {
      // Check if the role name already exists
      const existingRole = await this.userTypeMasterRepository.findOne({
        where: { name: createUserTypeDto.name },
      });

      if (existingRole) {
        throw new HttpException(
          'UserType already exists',
          HttpStatus.BAD_REQUEST,
        );
      }

      // Validate user type

      const userTypeInstance =
        this.userTypeMasterRepository.create(createUserTypeDto);
      userTypeInstance.createdBy =  user.id ?? null;
      await this.userTypeMasterRepository.save(userTypeInstance);
      return 'UserType created successfully';
    } catch (err) {
      if (err.status) {
        throw err;
      }
      throw new HttpException(err, HttpStatus.BAD_REQUEST);
    }
  }

  async updateUserType(
    userTypeId: string,
    updateUserTypeDto: UpdateUserTypeDto,
    tokenDetails: any,
  ) {
    try {
      const userType = await this.userTypeMasterRepository.findOne({
        where: { id: userTypeId },
      });

      if (!userType) {
        throw new HttpException('No UserType Found', HttpStatus.NOT_FOUND);
      }
      // Check if the user type name already exists (and is not the same record)
      const existingUserType = await this.userTypeMasterRepository.findOne({
        where: { name: updateUserTypeDto.name },
      });

      if (existingUserType && existingUserType.id !== userTypeId) {
        throw new HttpException(
          'UserType name already exists',
          HttpStatus.BAD_REQUEST,
        );
      }

      userType.name = updateUserTypeDto.name ?? userType.name;
      userType.updatedBy = tokenDetails.userId;

      await this.userTypeMasterRepository.save(userType);

      return 'Updated Successfully';
    } catch (err) {
      if (err instanceof HttpException) {
        throw err;
      }
      throw new HttpException(
        'Something went wrong',
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  async statusUpdateUserType(
    userTypeId: string,
    statusDto: StatusDto,
    tokenDetails: any,
  ) {
    try {
      const userType = await this.userTypeMasterRepository.findOne({
        where: { id: userTypeId },
      });
      if (!userType) {
        throw new HttpException('No UserType Found', HttpStatus.NOT_FOUND);
      }

      userType.status = +statusDto.status;
      userType.updatedBy = tokenDetails.userId;
      await this.userTypeMasterRepository.save(userType);
      return 'Update successfully';
    } catch (err) {
      if (err.status) {
        throw err;
      }
      throw new HttpException(err, HttpStatus.BAD_REQUEST);
    }
  }
}
