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
  Query,
  Put,
} from '@nestjs/common';
import { CenterService } from './center.service';
import { CreateCenterDto } from './dto/create-center.dto';
import { UpdateCenterDto } from './dto/update-center.dto';
import { JwtAuthGuard } from '../auth/guards/auth-roles.guard';
import { CreateCenterAdminDto } from './dto/create-center-admin.dto';
import { ApiQuery } from '@nestjs/swagger';
import { GetStudentsQueryDto } from './dto/student.dto';

@UseGuards(JwtAuthGuard)
@Controller('center')
export class CenterController {
  constructor(private readonly centerService: CenterService) {}

  @Get()
  @ApiQuery({
    name: 'search',
    required: false,
    type: String,
    description: 'Search by center name or id',
  })
  @ApiQuery({
    name: 'page',
    required: false,
    type: Number,
    description: 'Page number (default: 1)',
  })
  @ApiQuery({
    name: 'limit',
    required: false,
    type: Number,
    description: 'Items per page (default: 10)',
  })
  centerList(
    @Query('search') search?: string,
    @Query('page') page = 1,
    @Query('limit') limit = 10,
  ) {
    return this.centerService.centerList(Number(page), Number(limit), search);
  }

  // Center List for Dropdown for Create Center Admin
  @Get('list')
  @ApiQuery({
    name: 'search',
    required: false,
    type: String,
    description: 'Search by center name',
  })
  centerListDropdown(@Query('search') search?: string) {
    return this.centerService.centerListDropdown(search);
  }

  @Get('admin')
  @ApiQuery({
    name: 'search',
    required: false,
    type: String,
    description: 'Search by admin full name',
  })
  centerAdminList(@Query('search') search?: string) {
    return this.centerService.centerAdminList(search);
  }

  // Center Admin List for Table View
  @Get('admin/list')
  @ApiQuery({
    name: 'search',
    required: false,
    type: String,
    description: 'Search by center admin name or id',
  })
  @ApiQuery({
    name: 'page',
    required: false,
    type: Number,
    description: 'Page number (default: 1)',
  })
  @ApiQuery({
    name: 'limit',
    required: false,
    type: Number,
    description: 'Items per page (default: 10)',
  })
  centerAdminListWithPagination(
    @Query('search') search?: string,
    @Query('page') page = 1,
    @Query('limit') limit = 10,
  ) {
    return this.centerService.centerAdminListWithPagination(
      Number(page),
      Number(limit),
      search,
    );
  }

  @Get('track')
  @ApiQuery({
    name: 'search',
    required: false,
    type: String,
    description: 'Search by center  name',
  })
  @ApiQuery({
    name: 'page',
    required: false,
    type: Number,
    description: 'Page number (default: 1)',
  })
  @ApiQuery({
    name: 'limit',
    required: false,
    type: Number,
    description: 'Items per page (default: 10)',
  })
  centerAdminTrackingListWithPagination(
    @Query('search') search?: string,
    @Query('page') page = 1,
    @Query('limit') limit = 10,
  ) {
    return this.centerService.centerAdminTrackingListWithPagination(
      Number(page),
      Number(limit),
      search,
    );
  }

  @Get(':id')
  centerById(@Param('id') id: string) {
    return this.centerService.centerById(id);
  }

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

  @Post('status/:id/:status')
  async updateStatus(
    @Req() request: any,
    @Param('id') id: string,
    @Param('status') status: string,
  ) {
    const uid = Number(request?.user?.userId) || null;
    return this.centerService.updateStatus(id, +status, uid);
  }

  @Put(':id')
  updateCenter(
    @Req() request: any,
    @Param('id') id: string,
    @Body() updateCenterDto: UpdateCenterDto,
  ) {
    return this.centerService.updateCenter(id, updateCenterDto, request.user);
  }

  @Get('admin/:id')
  centerAdminDetailsById(@Param('id') id: string) {
    return this.centerService.centerAdminDetailsById(id);
  }

  @Put('admin/:id')
  updateCenterAdmin(
    @Param('id') id: string,
    @Req() request: any,
    @Body() createCenterAdminDto: CreateCenterAdminDto,
  ) {
    return this.centerService.updateCenterAdmin(
      id,
      request.user.userId,
      createCenterAdminDto,
    );
  }

  @Get('staff/:centerAdminId')
  @ApiQuery({
    name: 'search',
    required: false,
    type: String,
    description: 'Search by staff name',
  })
  @ApiQuery({ name: 'page', required: false })
  @ApiQuery({ name: 'limit', required: false })
  async getStaffList(
    @Query('page') page = 1,
    @Query('limit') limit = 10,
    @Param('centerAdminId') centerAdminId: string,
    @Req() req: Request,
    @Query('search') search?: string,
  ) {
    const adminId = (req as any).user?.userId;
    return this.centerService.getStaffListByAdminId(
      Number(page),
      Number(limit),
      +centerAdminId,
      search,
    );
  }

  @Get('staff/:staffId/students')
  @ApiQuery({
    name: 'search',
    required: false,
    type: String,
    description: 'Search by student name',
  })
  @ApiQuery({
    name: 'status',
    required: false,
    type: String,
    description: 'Search by status',
  })
  @ApiQuery({ name: 'page', required: false })
  @ApiQuery({ name: 'limit', required: false })
  getStudentsByStaffId(
    @Param('staffId') staffId: number,
    @Query() query: GetStudentsQueryDto,
  ) {
    const { page, limit, status, search } = query;

    return this.centerService.getStudentsByStaffId(
      +staffId,
      +page,
      +limit,
      status,
      search,
    );
  }
}
