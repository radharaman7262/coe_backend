import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  UseGuards,
  Req,
} from '@nestjs/common';
import { CenterService } from './center.service';
import { CreateCenterDto } from './dto/create-center.dto';
import { UpdateCenterDto } from './dto/update-center.dto';
import { JwtAuthGuard } from '../auth/guards/auth-roles.guard';
import { CreateCenterAdminDto } from './dto/create-center-admin.dto';

@UseGuards(JwtAuthGuard)
@Controller('center')
export class CenterController {
  constructor(private readonly centerService: CenterService) {}

  @Post()
  create(@Req() request: any, @Body() createCenterDto: CreateCenterDto) {
    return this.centerService.create(request.user.userId, createCenterDto);
  }

  @Post('admin')
  centerAdmin(
    @Req() request: any,
    @Body() createCenterAdminDto: CreateCenterAdminDto,
  ) {
    return this.centerService.centerAdmin(
      request.user.userId,
      createCenterAdminDto,
    );
  }
}
