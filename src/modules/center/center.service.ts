import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { CreateCenterDto } from './dto/create-center.dto';
import { UpdateCenterDto } from './dto/update-center.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CenterMaster } from './entities/center.entity';

@Injectable()
export class CenterService {
  constructor(
    @InjectRepository(CenterMaster)
    private readonly centerMasterRepository: Repository<CenterMaster>,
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
}
