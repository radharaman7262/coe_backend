// import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { CreateAdminDto } from './dto/create-admin.dto';
import { UpdateAdminDto } from './dto/update-admin.dto';
import { randomBytes } from 'crypto';
import * as bcrypt from 'bcrypt';
import * as crypto from 'crypto';
import * as nodemailer from 'nodemailer';
import { CreateStudentDto } from './dto/create-student.dto';
import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, Between } from 'typeorm';

import {
  LanguageMaster,
  Student,
  StudentDocumentMapping,
} from '../students/entities/student.entity';
import {
  UserLanguageMapping,
  UserMaster,
  UserSpecializationMapping,
} from '../users/entities/user.entity';
import {
  SlotBookingMaster,
  SlotTimeMaster,
} from '../slots/entities/slot.entity';
import * as dayjs from 'dayjs';
import { AssignSessionDto } from './dto/create-assign-session.dto';
import { CreateStaffDto } from './dto/create-staff.dto';
import {
  RoleMaster,
  SpecializationMaster,
} from '../roles/entities/role.entity';
import { UserTypeMaster } from '../user-type/entities/user-type.entity';
const isSameOrBefore = require('dayjs/plugin/isSameOrBefore');

dayjs.extend(isSameOrBefore);
@Injectable()
export class AdminService {
  constructor(
    @InjectRepository(Student)
    private readonly studentRepository: Repository<Student>,
    @InjectRepository(StudentDocumentMapping)
    private readonly studentDocumentRepository: Repository<StudentDocumentMapping>,
    @InjectRepository(UserMaster)
    private readonly userRepository: Repository<UserMaster>,
    @InjectRepository(SlotBookingMaster)
    private readonly slotBookingRepo: Repository<SlotBookingMaster>,
    @InjectRepository(SlotTimeMaster)
    private readonly slotTimeMasterRepo: Repository<SlotTimeMaster>,
    @InjectRepository(LanguageMaster)
    private readonly languageRepo: Repository<LanguageMaster>,
  ) {}

  async createStudent(
    uid: any,
    createStudentDto: CreateStudentDto,
    files: Express.Multer.File[],
  ) {
    try {
      const existingStudent = await this.studentRepository.findOne({
        where: { name: createStudentDto.name },
      });

      if (existingStudent) {
        throw new HttpException(
          `${createStudentDto.name} already exists !`,
          HttpStatus.BAD_REQUEST,
        );
      }

      const student = this.studentRepository.create();

      student.name = createStudentDto.name;
      student.gender = createStudentDto.gender;
      student.dob = createStudentDto.dob
        ? new Date(createStudentDto.dob)
        : null;

      student.udiseCode = createStudentDto.udiseCode ?? null;
      student.schoolName = createStudentDto.schoolName;
      student.difficulties = createStudentDto.difficulties;
      student.familyType = createStudentDto.familyType ?? null;
      student.siblings = createStudentDto.siblings ?? null;

      student.fatherName = createStudentDto.fatherName ?? null;
      student.fatherAge = createStudentDto.fatherAge ?? null;
      student.fatherOccupation = createStudentDto.fatherOccupation ?? null;
      student.fatherPhone = createStudentDto.fatherPhone ?? null;

      student.motherName = createStudentDto.motherName ?? null;
      student.motherAge = createStudentDto.motherAge ?? null;
      student.motherOccupation = createStudentDto.motherOccupation ?? null;
      student.motherPhone = createStudentDto.motherPhone ?? null;

      student.grade = { id: createStudentDto.gradeId } as any;

      student.language = createStudentDto.languageId
        ? ({ id: createStudentDto.languageId } as any)
        : null;

      student.status = 1;
      student.createdBy = uid;

      const savedStudent = await this.studentRepository.save(student);

      /* ---------------- Documents ---------------- */
      if (files?.length) {
        for (const file of files) {
          const doc = this.studentDocumentRepository.create();

          doc.name = file.originalname;
          doc.url = `/uploads/students/documents/${file.filename}`;
          doc.student = savedStudent;
          doc.status = 1;
          doc.createdBy = { id: uid } as any;

          await this.studentDocumentRepository.save(doc);
        }
      }

      return {
        message: 'Student created successfully',
        studentId: savedStudent.id,
      };
    } catch (err) {
      if (err.status) {
        throw err;
      }
      throw new HttpException(err, HttpStatus.BAD_REQUEST);
    }
  }

  async findAllPsychologist(search?: string) {
    try {
      const qb = this.userRepository
        .createQueryBuilder('u')
        .leftJoin('userspecializationmapping', 'usm', 'usm.userId = u.id')
        .leftJoin('specializationmaster', 's', 's.id = usm.specializationId')
        .leftJoin('slotbookingmaster', 'sb', 'sb.userId = u.id')
        .where('u.status = :status', { status: 1 })
        .andWhere('u.roleId = :roleId', { roleId: 3 });

      if (search) {
        qb.andWhere('(u.firstName LIKE :search OR u.lastName LIKE :search)', {
          search: `%${search}%`,
        });
      }

      const data = await qb
        .select([
          'u.id AS id',
          'u.firstName AS firstName',
          'u.lastName AS lastName',
          'u.email AS email',
          'u.phone AS phone',
          'GROUP_CONCAT(DISTINCT s.name) AS specializations',
          'COUNT(DISTINCT sb.studentId) AS assignedStudentsCount',
        ])
        .groupBy('u.id')
        .getRawMany();

      return data.map((row) => ({
        id: row.id,
        name: `${row.firstName} ${row.lastName}`,
        email: row.email,
        phone: row.phone,
        specializations: row.specializations
          ? row.specializations.split(',')
          : [],
        assignedStudentsCount: Number(row.assignedStudentsCount),
        status: 1,
      }));
    } catch (error) {
      console.error('Error in findAllPsychologist:', error);

      throw new HttpException(
        'Failed to fetch psychologist list',
        HttpStatus.BAD_REQUEST,
      );
    }
  }

  async getPsychologistAvailability(
    psychologistId: string,
    startDate: string,
    endDate: string,
  ) {
    try {
      const psychologist = await this.userRepository.findOne({
        where: { id: psychologistId },
        relations: ['role'],
      });

      if (!psychologist || !psychologist.role) {
        throw new HttpException(
          'Psychologist or role not found',
          HttpStatus.NOT_FOUND,
        );
      }

      const roleId = psychologist.role.id;

      const allSlots = await this.slotTimeMasterRepo.find({
        where: {
          role: { id: roleId },
        },
        order: {
          startTime: 'ASC',
        },
      });

      const bookings = await this.slotBookingRepo.find({
        where: {
          user: { id: psychologistId },
        },
        relations: ['slot'],
      });

      const bookedMap: Record<string, string[]> = {};

      for (const booking of bookings) {
        const date = booking.bookingDate;

        if (!bookedMap[date]) {
          bookedMap[date] = [];
        }

        bookedMap[date].push(booking.slot.id);
      }

      const response = [];
      let currentDate = dayjs(startDate);
      const end = dayjs(endDate);

      while (
        currentDate.isBefore(end, 'day') ||
        currentDate.isSame(end, 'day')
      ) {
        const dateStr = currentDate.format('YYYY-MM-DD');
        const bookedSlotIds = bookedMap[dateStr] || [];

        const availableSlots = allSlots.filter(
          (slot) => !bookedSlotIds.includes(slot.id),
        );

        response.push({
          date: dateStr,
          totalSlots: allSlots.length,
          bookedSlots: bookedSlotIds.length,
          availableSlotsCount: availableSlots.length,
          slots: availableSlots.map((slot) => ({
            slotId: slot.id,
            startTime: slot.startTime,
            endTime: slot.endTime,
          })),
        });

        currentDate = currentDate.add(1, 'day');
      }

      return response;
    } catch (error) {
      console.error('Availability Error:', error);
      throw new HttpException(
        'Failed to fetch psychologist availability',
        HttpStatus.BAD_REQUEST,
      );
    }
  }

  async assignSession(adminId: number, dto: AssignSessionDto) {
    try {
      const slot = await this.slotTimeMasterRepo.findOne({
        where: { id: String(dto.slotId) },
      });

      if (!slot) {
        throw new HttpException('Slot not found', HttpStatus.NOT_FOUND);
      }

      const psychologist = await this.userRepository.findOne({
        where: { id: String(dto.userId) },
      });

      if (!psychologist) {
        throw new HttpException('Psychologist not found', HttpStatus.NOT_FOUND);
      }

      const student = await this.studentRepository.findOne({
        where: { id: String(dto.studentId) },
      });

      if (!student) {
        throw new HttpException('Student not found', HttpStatus.NOT_FOUND);
      }

      const existingBooking = await this.slotBookingRepo.findOne({
        where: {
          slot: { id: dto.slotId } as any,
          user: { id: dto.userId } as any,
          bookingDate: dto.bookingDate,
        },
      });

      if (existingBooking) {
        throw new HttpException(
          'Slot already booked for this date',
          HttpStatus.BAD_REQUEST,
        );
      }

      const booking = this.slotBookingRepo.create({
        slot: { id: dto.slotId } as any,
        user: { id: dto.userId } as any,
        student: { id: dto.studentId } as any,
        bookingDate: dto.bookingDate,
        notes: dto.notes ?? null,
        goal: dto.goal ?? null,
        subGoal: dto.subGoal ?? null,
        status: '1',
        createdBy: { id: adminId } as any,
        updatedBy: { id: adminId } as any,
      });

      await this.slotBookingRepo.save(booking);

      return {
        message: 'Session assigned successfully',
        bookingId: booking.id,
      };
    } catch (error) {
      if (error.status) throw error;

      console.error('Assign Session Error:', error);
      throw new HttpException(
        'Failed to assign session',
        HttpStatus.BAD_REQUEST,
      );
    }
  }

  async getStudentList(
    page: number,
    limit: number,
    search?: string,
    status?: number,
  ) {
    try {
      const offset = (page - 1) * limit;

      const qb = this.studentRepository
        .createQueryBuilder('s')
        .leftJoin('slotbookingmaster', 'sb', 'sb.studentId = s.id')
        .leftJoin('slottimemaster', 'st', 'st.id = sb.slotId')
        .leftJoin('usermaster', 'u', 'u.id = sb.userId')
        .where('s.status = :status', { status: status ?? 1 });

      if (search) {
        qb.andWhere('(s.name LIKE :search OR s.id LIKE :search)', {
          search: `%${search}%`,
        });
      }

      const data = await qb
        .select([
          's.id AS studentId',
          's.name AS studentName',
          's.gender AS gender',
          's.dob AS dob',

          'sb.bookingDate AS sessionDate',
          'sb.status AS sessionStatus',

          'st.startTime AS startTime',
          'st.endTime AS endTime',

          'u.firstName AS psyFirstName',
          'u.lastName AS psyLastName',
        ])
        .orderBy('sb.bookingDate', 'DESC')
        .limit(limit)
        .offset(offset)
        .getRawMany();

      const total = await qb.getCount();

      const result = data.map((row) => {
        const age = row.dob ? dayjs().diff(dayjs(row.dob), 'year') : null;

        let duration = null;

        return {
          studentId: row.studentId,
          name: row.studentName,
          age,
          gender: row.gender,

          sessionSchedule: row.sessionDate
            ? {
                date: row.sessionDate,
                startTime: row.startTime,
                endTime: row.endTime,
              }
            : null,

          assignedPsychologist: row.psyFirstName
            ? `${row.psyFirstName} ${row.psyLastName}`
            : null,

          sessionStatus: row.sessionStatus,
        };
      });

      return {
        page,
        limit,
        total,
        data: result,
      };
    } catch (error) {
      console.error('Get Student List Error:', error);
      throw new HttpException(
        'Failed to fetch student list',
        HttpStatus.BAD_REQUEST,
      );
    }
  }

  private generatePassword(): string {
    return crypto.randomBytes(5).toString('hex');
  }
  private async sendStaffEmail(email: string, name: string, password: string) {
    const transporter = nodemailer.createTransport({
      host: 'smtp.gmail.com',
      port: 587,
      secure: false,
      auth: {
        user: process.env.MAIL_USER,
        pass: process.env.MAIL_PASS,
      },
    });

    await transporter.sendMail({
      from: `"Admin" <${process.env.MAIL_USER}>`,
      to: email,
      subject: 'Your Staff Account Credentials',
      html: `
      <p>Hello <b>${name}</b>,</p>
      <p>Your account has been created.</p>
      <p><b>Username:</b> ${email}</p>
      <p><b>Password:</b> ${password}</p>
      <p>Please change your password after login.</p>
    `,
    });
  }

  async createStaff(adminId: number, dto: CreateStaffDto) {
    try {
      const existing = await this.userRepository.findOne({
        where: { email: dto.email },
      });

      if (existing) {
        throw new HttpException('Email already exists', HttpStatus.BAD_REQUEST);
      }

      const plainPassword = randomBytes(5).toString('hex'); // 10 chars

      const encryptedPassword = await bcrypt.hash(plainPassword, 10);

      const user = this.userRepository.create({
        firstName: dto.firstName,
        lastName: dto.lastName,
        email: dto.email,
        phone: dto.phone ?? null,

        password: encryptedPassword,
        status: 1,
        isEmailSent: 0,

        role: { id: dto.roleId } as any,
        createdBy: { id: adminId } as any,
      });

      const savedUser = await this.userRepository.save(user);

      await this.sendStaffEmail(dto.email, dto.firstName, plainPassword);

      await this.userRepository.update(
        { id: savedUser.id },
        { isEmailSent: 1 },
      );

      return {
        message: 'Staff created successfully',
        userId: savedUser.id,
      };
    } catch (error) {
      if (error.status) throw error;

      console.error('Create Staff Error:', error);
      throw new HttpException('Failed to create staff', HttpStatus.BAD_REQUEST);
    }
  }

  findAll() {
    return `This action returns all admin`;
  }

  findOne(id: number) {
    return `This action returns a #${id} admin`;
  }

  update(id: number, updateAdminDto: UpdateAdminDto) {
    return `This action updates a #${id} admin`;
  }

  remove(id: number) {
    return `This action removes a #${id} admin`;
  }
}
