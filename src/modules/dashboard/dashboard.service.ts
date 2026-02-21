import {
  BadRequestException,
  HttpException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { CreateDashboardDto } from './dto/create-dashboard.dto';
import { UpdateDashboardDto } from './dto/update-dashboard.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { UserMaster } from '../users/entities/user.entity';
import { Repository } from 'typeorm';

@Injectable()
export class DashboardService {
  constructor(
    @InjectRepository(UserMaster)
    private readonly userMasterRepo: Repository<UserMaster>,
  ) {}
  async updateStatus(id: string, status: number, uid: any) {
    try {
      if (![0, 1].includes(status)) {
        throw new BadRequestException('Invalid status value.');
      }

      const centerAdmin = await this.userMasterRepo.findOneBy({ id });

      if (!centerAdmin) {
        throw new NotFoundException('Center Admin not found.');
      }

      if (centerAdmin.status === status) {
        throw new BadRequestException(
          status === 1
            ? 'Center Admin already enabled.'
            : 'Center Admin already disabled.',
        );
      }

      centerAdmin.status = status;
      centerAdmin.updatedBy = uid;

      await this.userMasterRepo.save(centerAdmin);
      return 'Successfully status updated';
    } catch (error) {
      if (error instanceof HttpException) {
        throw error;
      }
      throw new BadRequestException(error);
    }
  }
}
