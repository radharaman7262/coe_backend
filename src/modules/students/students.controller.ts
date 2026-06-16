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
import { StudentsService } from './students.service';
import { CreateStudentDto } from './dto/create-student.dto';
import { UpdateStudentDto } from './dto/update-student.dto';
import { JwtAuthGuard } from '../auth/guards/auth-roles.guard';
import { AssignCaseManagerDto } from './dto/assign-case-manager.dto';
import { ApiOperation, ApiBody, ApiResponse } from '@nestjs/swagger';

@Controller('students')
export class StudentsController {
  constructor(private readonly studentsService: StudentsService) {}

  @Post()
  create(@Body() createStudentDto: CreateStudentDto) {
    return this.studentsService.create(createStudentDto);
  }

  @UseGuards(JwtAuthGuard)
  @Post('assign-case-manager')
  @ApiOperation({ summary: 'Assign or Update Case Manager for Student' })
  @ApiBody({ type: AssignCaseManagerDto })
  @ApiResponse({ status: 200, description: 'Success' })
  async assignCaseManager(
    @Body() dto: AssignCaseManagerDto,
    @Req() req: any,
  ) {
    const loginUserId = req.user.userId;
    return this.studentsService.assignCaseManager(dto, loginUserId);
  }

  @UseGuards(JwtAuthGuard)
  @Get(':studentId/case-manager-specialists')
  @ApiOperation({ summary: 'Get all specialists and highlight current case manager' })
  @ApiResponse({ status: 200, description: 'Success' })
  async getCaseManagerSpecialists(
    @Param('studentId') studentId: string,
    @Req() req: any,
  ) {
    const loginUserId = req.user.userId;
    return this.studentsService.getCaseManagerSpecialists(Number(studentId), loginUserId);
  }

  //FIND ALL
  @Get()
  findAll() {
    return this.studentsService.findAll();
  }

  @UseGuards(JwtAuthGuard)
  @Get('states')
  async states() {
    return this.studentsService.states();
  }

  @UseGuards(JwtAuthGuard)
  @Get('district/:stateId')
  async districtByStateId(@Param('stateId') stateId: number) {
    return this.studentsService.districtByStateId(Number(stateId));
  }

  @UseGuards(JwtAuthGuard)
  @Get('block/:districtId')
  async blockByDistrictId(@Param('districtId') districtId: number) {
    return this.studentsService.blockByDistrictId(Number(districtId));
  }

  @UseGuards(JwtAuthGuard)
  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.studentsService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateStudentDto: UpdateStudentDto) {
    return this.studentsService.update(+id, updateStudentDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.studentsService.remove(+id);
  }

  @UseGuards(JwtAuthGuard)
  @Get('goals/:id')
  async getStudentGoalsById(@Req() request: any, @Param('id') id: number) {
    const userId = +request?.user?.userId;
    const userSpecializationId = +request?.user?.specializationId;
    return this.studentsService.getStudentGoalsById(
      Number(id),
      userId,
      userSpecializationId,
    );
  }

  @UseGuards(JwtAuthGuard)
  @Get('sessions/:id')
  async getStudentSessionById(@Req() request: any, @Param('id') id: number) {
    const userId = +request?.user?.userId;
    const userSpecializationId = +request?.user?.specializationId;
    return this.studentsService.getStudentSessionById(
      +id,
      userId,
      userSpecializationId,
    );
  }

  @UseGuards(JwtAuthGuard)
  @Get('assessmentData/:id')
  async getStudentAssessmentsById(
    @Req() request: any,
    @Param('id') id: number,
  ) {
    const userId = +request?.user?.userId;
    const userSpecializationId = +request?.user?.specializationId;
    return this.studentsService.getStudentAssessmentsById(
      Number(id),
      userId,
      userSpecializationId,
    );
  }

  @UseGuards(JwtAuthGuard)
  @Get('remarks/:id')
  async getStudentRemarksById(@Req() request: any, @Param('id') id: number) {
    const userId = +request?.user?.userId;
    const userSpecializationId = +request?.user?.specializationId;
    return this.studentsService.getStudentRemarksById(
      Number(id),
      userId,
      userSpecializationId,
    );
  }
}
