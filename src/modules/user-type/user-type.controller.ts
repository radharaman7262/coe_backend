import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  Query,
  UseGuards,
  Req,
  Put,
} from '@nestjs/common';
import { UserTypeService } from './user-type.service';
import { JwtDatabaseAuthGuard } from '../auth/access-control/JwtDatabaseAuthGuard';
import { CreateUserTypeDto } from './dto/create-user-type.dto';
import { UpdateUserTypeDto } from './dto/update-user-type.dto';
import { StatusDto } from './dto/create-user-type.dto';

@Controller('user-type')
export class UserTypeController {
  constructor(private readonly userTypeService: UserTypeService) {}
  @UseGuards(JwtDatabaseAuthGuard)
  @Get()
  async findAll(@Query('page') page = 1, @Query('limit') limit = 10) {
    return this.userTypeService.findAll(page, limit);
  }

  @UseGuards(JwtDatabaseAuthGuard)
  @Get(':userTypeId')
  findOne(@Param('userTypeId') userTypeId: string) {
    return this.userTypeService.findOne(userTypeId);
  }

  @UseGuards(JwtDatabaseAuthGuard)
  @Post()
  userTypeCreate(
    @Body() createUserTypeDto: CreateUserTypeDto,

    @Req() request: any,
  ) {
    return this.userTypeService.create(createUserTypeDto, request.user);
  }

  @UseGuards(JwtDatabaseAuthGuard)
  @Put(':userTypeId')
  updateUserType(
    @Req() request: any,
    @Param('userTypeId') userTypeId: string,
    @Body() updateUserTypeDto: UpdateUserTypeDto,
  ) {
    return this.userTypeService.updateUserType(
      userTypeId,
      updateUserTypeDto,
      request.user,
    );
  }

  @UseGuards(JwtDatabaseAuthGuard)
  @Post('status/:userTypeId')
  statusUpdateUserType(
    @Req() request: any,
    @Param('userTypeId') userTypeId: string,
    @Body() statusDto: StatusDto,
  ) {
    return this.userTypeService.statusUpdateUserType(
      userTypeId,
      statusDto,
      request.user,
    );
  }
}
