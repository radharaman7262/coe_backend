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
  UseInterceptors,
  UploadedFiles,
  Query,
  Put,
} from '@nestjs/common';
import { AdminService } from './admin.service';
import { CreateAdminDto } from './dto/create-admin.dto';
import { UpdateAdminDto } from './dto/update-admin.dto';
import { JwtAuthGuard } from '../auth/guards/auth-roles.guard';
import { request } from 'http';
import { CreateStudentDto } from './dto/create-student.dto';
import { studentDocumentsMulterConfig } from 'src/utils/student-documents.multer';
import { FilesInterceptor } from '@nestjs/platform-express';
import { ApiBody, ApiConsumes, ApiParam, ApiQuery } from '@nestjs/swagger';
import { CreateStudentSwaggerDto } from './dto/create-student-swagger.dto';
import { AssignSessionDto } from './dto/create-assign-session.dto';
import { CreateStaffDto } from './dto/create-staff.dto';
import { UpdateStaffDto } from './dto/update-staff.dto';

@UseGuards(JwtAuthGuard)
@Controller('admin')
export class AdminController {
  constructor(private readonly adminService: AdminService) {}

  @Post('students')
  @ApiConsumes('multipart/form-data')
  @ApiBody({ type: CreateStudentSwaggerDto })
  @UseInterceptors(
    FilesInterceptor('documents', 2, studentDocumentsMulterConfig),
  )
  @ApiConsumes('multipart/form-data')
  async createStudent(
    @UploadedFiles() files: Express.Multer.File[],
    @Body() createStudentDto: CreateStudentDto,
    @Req() req: Request,
  ) {
    const uid = (req as any).user?.userId;

    return this.adminService.createStudent(uid, createStudentDto, files);
  }

  @Get('psychologist')
  @ApiQuery({
    name: 'search',
    required: false,
    type: String,
    description: 'Search psychologist by first or last name',
  })
  async findAllPsychologist(
    @Req() req: Request,
    @Query('search') search?: string,
  ) {
    const uid = (req as any).user?.userId;
    return await this.adminService.findAllPsychologist(uid, search);
  }

  @Get('psychologist/:userId')
  @ApiParam({ name: 'userId', type: Number })
  @ApiQuery({ name: 'startDate', required: true })
  @ApiQuery({ name: 'endDate', required: true })
  async getAvailability(
    @Param('userId') userId: string,
    @Query('startDate') startDate: string,
    @Query('endDate') endDate: string,
  ) {
    return this.adminService.getPsychologistAvailability(
      userId,
      startDate,
      endDate,
    );
  }

  @Post('assign-session')
  @ApiBody({ type: AssignSessionDto })
  async assignSession(@Body() dto: AssignSessionDto, @Req() req: Request) {
    const uid = (req as any).user?.userId;
    const specializationId = (req as any).user?.specializationId;
    return this.adminService.assignSession(uid, specializationId, dto);
  }

  @Get('students')
  @ApiQuery({ name: 'page', required: false })
  @ApiQuery({ name: 'limit', required: false })
  @ApiQuery({ name: 'search', required: false })
  @ApiQuery({ name: 'status', required: false })
  async getStudentList(
    @Req() req: Request,
    @Query('page') page = 1,
    @Query('limit') limit = 10,
    @Query('search') search?: string,
    @Query('status') status?: number,
  ) {
    const userId = (req as any).user?.userId;
    return this.adminService.getStudentList(
      // userId,
      175,
      Number(page),
      Number(limit),
      search,
      status,
    );
  }

  @Post('staff')
  @ApiBody({ type: CreateStaffDto })
  async createStaff(@Body() dto: CreateStaffDto, @Req() req: Request) {
    const adminId = (req as any).user?.userId;
    return this.adminService.createStaff(adminId, dto);
  }

  @Get('dashboard/admin/staff')
  @ApiQuery({ name: 'page', required: false })
  @ApiQuery({ name: 'limit', required: false })
  async getStaffList(
    @Query('page') page = 1,
    @Query('limit') limit = 10,
    @Req() req: Request,
  ) {
    const adminId = (req as any).user?.userId;
    return this.adminService.getStaffList(Number(page), Number(limit), adminId);
  }

  @Get('dashboard/admin/session')
  @ApiQuery({ name: 'page', required: false })
  @ApiQuery({ name: 'limit', required: false })
  @ApiQuery({ name: 'search', required: false })
  @ApiQuery({ name: 'status', required: false })
  @ApiQuery({ name: 'assignedToMe', required: false })
  async getSessionList(
    @Req() req: Request,
    @Query('page') page = 1,
    @Query('limit') limit = 10,
    @Query('search') search?: string,
    @Query('status') status?: number,
    @Query('assignedToMe') assignedToMe?: string,
  ) {
    const userId = (req as any).user?.userId;

    return this.adminService.getSessionList(
      userId,
      Number(page),
      Number(limit),
      search,
      status,
      assignedToMe,
    );
  }

  @Get('students/:id')
  async getStudentById(@Param('id') id: number) {
    return this.adminService.getStudentById(Number(id));
  }

  @Get('dashboard/admin/grade')
  async grades(@Req() req: Request) {
    return this.adminService.grades(req.url);
  }

  @Get('dashboard/admin/occupation')
  async occupation(@Req() req: Request) {
    return this.adminService.occupation(req.url);
  }

  @Put('dashboard/admin/session/:id')
  @ApiBody({ type: AssignSessionDto })
  async updateSession(
    @Param('id') id: number,
    @Body() dto: AssignSessionDto,
    @Req() req: Request,
  ) {
    const uid = (req as any).user?.userId;

    return this.adminService.updateSession(Number(id), uid, dto);
  }

  @Get('schools')
  @ApiQuery({ name: 'udiseCode', required: true })
  async getSchoolByUdiseCode(@Query('udiseCode') udiseCode: string) {
    return this.adminService.getSchoolByUdiseCode(udiseCode);
  }

  @Get('languages')
  async getAllLanguages() {
    return await this.adminService.getAllLanguages();
  }

  @Post('staff/status/:id/:status')
  async updateStatus(
    @Req() request: any,
    @Param('id') id: string,
    @Param('status') status: string,
  ) {
    const uid = Number(request?.user?.userId) || null;
    return await this.adminService.updateStatus(id, +status, uid);
  }

  @Get('staff/:id')
  async getStaffById(@Param('id') id: string) {
    return this.adminService.getStaffById(Number(id));
  }

  @Put('staff/:id')
  @ApiBody({ type: UpdateStaffDto })
  async updateStaff(
    @Param('id') id: string,
    @Body() dto: UpdateStaffDto,
    @Req() req: Request,
  ) {
    const adminId = (req as any).user?.userId;
    return this.adminService.updateStaff(adminId, dto, id);
  }

  @Get('stats')
  async stats(@Req() req: Request) {
    const userId = (req as any).user?.userId;
    return this.adminService.stats(userId);
  }

  @Get('upcoming-session')
  @ApiQuery({ name: 'page', required: false, default: 1 })
  @ApiQuery({ name: 'limit', required: false, default: 10 })
  async upcomingSession(
    @Req() req: Request,
    @Query('page') page = 1,
    @Query('limit') limit = 10,
  ) {
    const userId = (req as any).user?.userId;
    return this.adminService.upcomingSession(userId, page, limit);
    return [
      {
        userName: 'Anjali Sharma',
        specialization: 'Therapist',
        studentId: '12',
        studentName: 'Aarav Mehta',
        sessionId: '1',
        sessionDate: '2026-06-04',
        sessionStartTime: '10:00',
        sessionEndTime: '10:30',
      },
      {
        userName: 'Aman Sharma',
        specialization: 'Therapist',
        studentId: '12',
        studentName: 'Aarav Mehta',
        sessionId: '1',
        sessionDate: '2026-06-04',
        sessionStartTime: '10:00',
        sessionEndTime: '10:30',
      },
      {
        userName: 'Nitin',
        specialization: 'Operational Therapist',
        studentId: '12',
        studentName: 'Aarav Juneja',
        sessionId: '1',
        sessionDate: '2026-06-04',
        sessionStartTime: '14:00',
        sessionEndTime: '14:30',
      },
    ];
  }

  @Get('recent-activity')
  async recentActivity(@Req() req: any) {
    const userId = (req as any).user?.userId;

    return this.adminService.recentActivity(userId);
  }
}
