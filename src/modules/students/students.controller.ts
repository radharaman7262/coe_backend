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

@Controller('students')
export class StudentsController {
  constructor(private readonly studentsService: StudentsService) {}

  @Post()
  create(@Body() createStudentDto: CreateStudentDto) {
    return this.studentsService.create(createStudentDto);
  }

  @Get()
  findAll() {
    return this.studentsService.findAll();
  }

  //@UseGuards(JwtAuthGuard)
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

  //@UseGuards(JwtAuthGuard)
  @Get('goals/:id')
  async getStudentGoalsById(@Param('id') id: number) {
    return this.studentsService.getStudentGoalsById(Number(id));
  }

  //@UseGuards(JwtAuthGuard)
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

  //@UseGuards(JwtAuthGuard)
  @Get('assessmentData/:id')
  async getStudentAssessmentsById(@Param('id') id: number) {
    return this.studentsService.getStudentAssessmentsById(Number(id));
  }

  //@UseGuards(JwtAuthGuard)
  @Get('remarks/:id')
  async getStudentRemarksById(@Param('id') id: number) {
    return this.studentsService.getStudentRemarksById(Number(id));
  }
}
