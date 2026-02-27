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
import { Repository, Between, DataSource } from 'typeorm';

import {
  GradeMaster,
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
  TransferMapping,
} from '../slots/entities/slot.entity';
import * as dayjs from 'dayjs';
import { AssignSessionDto } from './dto/create-assign-session.dto';
import { CreateStaffDto } from './dto/create-staff.dto';
import {
  RoleMaster,
  SpecializationMaster,
} from '../roles/entities/role.entity';
import { UserTypeMaster } from '../user-type/entities/user-type.entity';
import { cache } from 'src/utils/cache';
import { calculateOffset } from 'src/utils/utils';
import { EducatorMaster } from '../educator/entities/educator.entity';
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
    @InjectRepository(GradeMaster)
    private readonly gradeMasterRepo: Repository<GradeMaster>,
    @InjectRepository(SpecializationMaster)
    private readonly specializationMasterRepo: Repository<SpecializationMaster>,
    @InjectRepository(TransferMapping)
    private readonly transferMappingRepo: Repository<TransferMapping>,
    private readonly cache: cache,
    private connection: DataSource,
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
    } catch (err: any) {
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
        status: '0',
        createdBy: { id: adminId } as any,
        updatedBy: { id: adminId } as any,
      });

      await this.slotBookingRepo.save(booking);

      return {
        message: 'Session assigned successfully',
        bookingId: booking.id,
      };
    } catch (error: any) {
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
    } catch (error: any) {
      if (error.status) throw error;

      console.error('Create Staff Error:', error);
      throw new HttpException('Failed to create staff', HttpStatus.BAD_REQUEST);
    }
  }

  async getStaffList(page: number, limit: number) {
    try {
      const skip = (page - 1) * limit;

      const qb = this.userRepository
        .createQueryBuilder('u')
        .leftJoin('rolemaster', 'r', 'r.id = u.roleId')
        .leftJoin('userspecializationmapping', 'usm', 'usm.userId = u.id')
        .leftJoin(
          'specializationmaster',
          'spec',
          'spec.id = usm.specializationId',
        )
        .leftJoin('slotbookingmaster', 'sb', 'sb.userId = u.id')
        .where('u.roleId NOT IN (:...excludedRoles)', {
          excludedRoles: [1],
        })
        .andWhere('u.status IN (0,1)');

      qb.select([
        'u.id AS id',
        'u.firstName AS firstName',
        'u.lastName AS lastName',
        'u.email AS email',
        'u.phone AS phone',
        'u.status AS status',
        'r.name AS roleName',
        'GROUP_CONCAT(DISTINCT spec.name) AS specializations',
        'COUNT(DISTINCT sb.studentId) AS assignedStudents',
      ])
        .groupBy('u.id')
        .orderBy('u.createdAt', 'ASC')
        .offset(skip)
        .limit(limit);

      const data = await qb.getRawMany();

      const total = await this.userRepository
        .createQueryBuilder('u')
        .where('u.roleId NOT IN (:...excludedRoles)', {
          excludedRoles: [1],
        })
        .andWhere('u.status IN (0,1)')
        .getCount();

      return {
        total,
        page,
        limit,
        data: data.map((row) => ({
          id: row.id,
          name: `${row.firstName} ${row.lastName}`,
          email: row.email,
          role: row.roleName,
          specialist: row.specializations ? row.specializations.split(',') : [],
          phone: row.phone,
          assignedStudents: Number(row.assignedStudents),
          status: row.status,
        })),
      };
    } catch (error) {
      console.error('Get Staff List Error:', error);
      throw new HttpException(
        'Failed to fetch staff list',
        HttpStatus.BAD_REQUEST,
      );
    }
  }

  private calculateAge(dob: Date): number {
    const today = new Date();
    const birthDate = new Date(dob);

    let age = today.getFullYear() - birthDate.getFullYear();
    const month = today.getMonth() - birthDate.getMonth();

    if (month < 0 || (month === 0 && today.getDate() < birthDate.getDate())) {
      age--;
    }

    return age;
  }

  async getSessionList(
    userId: number,
    page: number,
    limit: number,
    search?: string,
    status?: number,
    assignedToMe?: string,
  ) {
    try {
      const skip = (page - 1) * limit;

      const qb = this.slotBookingRepo
        .createQueryBuilder('sb')
        .leftJoin('studentMaster', 'student', 'student.id = sb.studentId')
        .leftJoin('userMaster', 'staff', 'staff.id = sb.userId')
        .leftJoin('userspecializationmapping', 'usm', 'usm.userId = staff.id')
        .leftJoin('specializationmaster', 'sm', 'sm.id = usm.specializationId')
        .leftJoin('slotTimeMaster', 'slot', 'slot.id = sb.slotId');

      if (status !== undefined) {
        qb.andWhere('sb.status = :status', { status });
      }

      if (assignedToMe === 'true' && userId) {
        qb.andWhere('sb.userId = :userId', { userId });
      }

      if (search) {
        qb.andWhere(
          `(student.name LIKE :search 
          OR staff.firstName LIKE :search 
          OR staff.lastName LIKE :search
          OR sm.name LIKE :search)`,
          { search: `%${search}%` },
        );
      }

      qb.select([
        'sb.id AS sessionId',
        'student.id AS studentId',
        'sb.bookingDate AS bookingDate',
        'sb.status AS status',
        'student.name AS studentName',
        'student.dob AS dob',
        'student.gender AS gender',
        'staff.firstName AS staffFirstName',
        'staff.lastName AS staffLastName',
        'slot.startTime AS startTime',
        'slot.endTime AS endTime',
        'GROUP_CONCAT(DISTINCT sm.name) AS specializations',
      ])
        .groupBy('sb.id')
        .orderBy('sb.createdAt', 'DESC')
        .limit(limit)
        .offset(skip);

      const rawData = await qb.getRawMany();

      const data = rawData.map((item) => ({
        studentId: item.studentId,
        sessionId: item.sessionId,
        studentName: item.studentName,
        age: item.dob ? this.calculateAge(item.dob) : null,
        gender: item.gender,
        staffName:
          `${item.staffFirstName ?? ''} ${item.staffLastName ?? ''}`.trim(),
        specializations: item.specializations
          ? item.specializations.split(',')
          : [],
        bookingDate: item.bookingDate,
        startTime: item.startTime,
        endTime: item.endTime,
        status: item.status,
      }));

      const countQb = this.slotBookingRepo
        .createQueryBuilder('sb')
        .leftJoin('studentMaster', 'student', 'student.id = sb.studentId')
        .leftJoin('userMaster', 'staff', 'staff.id = sb.userId')
        .leftJoin('userspecializationmapping', 'usm', 'usm.userId = staff.id')
        .leftJoin('specializationmaster', 'sm', 'sm.id = usm.specializationId');

      if (status !== undefined) {
        countQb.andWhere('sb.status = :status', { status });
      }

      if (assignedToMe === 'true' && userId) {
        countQb.andWhere('sb.userId = :userId', { userId });
      }

      if (search) {
        countQb.andWhere(
          `(student.name LIKE :search 
          OR staff.firstName LIKE :search 
          OR staff.lastName LIKE :search
          OR sm.name LIKE :search)`,
          { search: `%${search}%` },
        );
      }

      const total = await countQb.getCount();

      return {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
        data,
      };
    } catch (error) {
      console.error('Get Session List Error:', error);
      throw new HttpException(
        'Failed to fetch session list',
        HttpStatus.BAD_REQUEST,
      );
    }
  }

  async getStudentById(studentId: number) {
    try {
      const qb = this.studentRepository
        .createQueryBuilder('s')
        .leftJoin('slotbookingmaster', 'sb', 'sb.studentId = s.id')
        .leftJoin('slottimemaster', 'st', 'st.id = sb.slotId')
        .leftJoin('usermaster', 'u', 'u.id = sb.userId')
        .leftJoin('userspecializationmapping', 'usm', 'usm.userId = u.id')
        .leftJoin('specializationmaster', 'sm', 'sm.id = usm.specializationId')
        .where('s.id = :studentId', { studentId })
        .andWhere('s.status = 1');

      const rawData = await qb
        .select([
          's.id AS studentId',
          's.name AS studentName',
          's.gender AS gender',
          's.dob AS dob',

          'sb.id AS sessionId',
          'sb.bookingDate AS sessionDate',
          'sb.status AS sessionStatus',

          'st.startTime AS startTime',
          'st.endTime AS endTime',

          'u.id AS psychologistId',
          'u.firstName AS psyFirstName',
          'u.lastName AS psyLastName',

          'GROUP_CONCAT(DISTINCT sm.name) AS specializations',
        ])
        .groupBy('sb.id')
        .orderBy('sb.bookingDate', 'DESC')
        .getRawMany();

      if (!rawData.length) {
        throw new HttpException('Student not found', HttpStatus.NOT_FOUND);
      }

      const studentInfo = {
        studentId: rawData[0].studentId,
        name: rawData[0].studentName,
        age: rawData[0].dob
          ? dayjs().diff(dayjs(rawData[0].dob), 'year')
          : null,
        gender: rawData[0].gender,
      };

      const sessions = rawData.map((row) => ({
        sessionId: row.sessionId,
        sessionDate: row.sessionDate,
        startTime: row.startTime,
        endTime: row.endTime,
        sessionStatus: row.sessionStatus,
        assignedPsychologist: row.psyFirstName
          ? {
              id: row.psychologistId,
              name: `${row.psyFirstName} ${row.psyLastName}`,
              specializations: row.specializations
                ? row.specializations.split(',')
                : [],
            }
          : null,
      }));

      return {
        ...studentInfo,
        sessions,
      };
    } catch (error) {
      console.error('Get Student By Id Error:', error);
      throw new HttpException(
        'Failed to fetch student details',
        HttpStatus.BAD_REQUEST,
      );
    }
  }

  async updateSession(
    sessionId: number,
    adminId: number,
    dto: AssignSessionDto,
  ) {
    try {
      // 🔎 Check if booking exists
      const existingSession = await this.slotBookingRepo.findOne({
        where: { id: String(sessionId) },
      });

      if (!existingSession) {
        throw new HttpException('Session not found', HttpStatus.NOT_FOUND);
      }

      // 🔎 Validate Slot
      const slot = await this.slotTimeMasterRepo.findOne({
        where: { id: String(dto.slotId) },
      });

      if (!slot) {
        throw new HttpException('Slot not found', HttpStatus.NOT_FOUND);
      }

      // 🔎 Validate Staff
      const psychologist = await this.userRepository.findOne({
        where: { id: String(dto.userId) },
      });

      if (!psychologist) {
        throw new HttpException('Psychologist not found', HttpStatus.NOT_FOUND);
      }

      // Validate Student
      const student = await this.studentRepository.findOne({
        where: { id: String(dto.studentId) },
      });

      if (!student) {
        throw new HttpException('Student not found', HttpStatus.NOT_FOUND);
      }

      // Check duplicate booking (exclude current session)
      const duplicateBooking = await this.slotBookingRepo
        .createQueryBuilder('sb')
        .where('sb.slotId = :slotId', { slotId: dto.slotId })
        .andWhere('sb.userId = :userId', { userId: dto.userId })
        .andWhere('sb.bookingDate = :bookingDate', {
          bookingDate: dto.bookingDate,
        })
        .andWhere('sb.id != :sessionId', { sessionId })
        .getOne();

      if (duplicateBooking) {
        throw new HttpException(
          'Slot already booked for this date',
          HttpStatus.BAD_REQUEST,
        );
      }

      // Check if pending session already exists for same staff & student
      const pendingSession = await this.slotBookingRepo.findOne({
        where: {
          student: { id: dto.studentId } as any,
          user: { id: dto.userId } as any,
          status: '0',
        },
      });

      if (pendingSession) {
        throw new HttpException(
          'Previous session is still pending for this student and staff',
          HttpStatus.BAD_REQUEST,
        );
      }

      // Check if student already booked same slot on same date
      const studentSlotExists = await this.slotBookingRepo
        .createQueryBuilder('sb')
        .where('sb.studentId = :studentId', { studentId: dto.studentId })
        .andWhere('sb.slotId = :slotId', { slotId: dto.slotId })
        .andWhere('sb.bookingDate = :bookingDate', {
          bookingDate: dto.bookingDate,
        })
        .getOne();

      if (studentSlotExists) {
        throw new HttpException(
          'Student already has a session booked for this slot and date',
          HttpStatus.BAD_REQUEST,
        );
      }

      existingSession.slot = { id: dto.slotId } as any;
      existingSession.user = { id: dto.userId } as any;
      existingSession.student = { id: dto.studentId } as any;
      existingSession.bookingDate = dto.bookingDate;
      existingSession.notes = dto.notes ?? null;
      existingSession.goal = dto.goal ?? null;
      existingSession.subGoal = dto.subGoal ?? null;
      existingSession.updatedBy = { id: adminId } as any;

      await this.slotBookingRepo.save(existingSession);

      return {
        message: 'Session updated successfully',
        sessionId: existingSession.id,
      };
    } catch (error: any) {
      if (error.status) throw error;

      console.error('Update Session Error:', error);
      throw new HttpException(
        'Failed to update session',
        HttpStatus.BAD_REQUEST,
      );
    }
  }

  async grades(url: string) {
    try {
      const cachedData = await this.cache.getFromCache(url);
      if (cachedData) {
        return cachedData;
      }
      const grades = await this.gradeMasterRepo.find();
      await this.cache.setToCache(url, grades);
      return grades;
    } catch (err) {
      if (err.status) {
        throw err;
      }
      throw new HttpException(err, HttpStatus.BAD_REQUEST);
    }
  }

  async occupation(url: string) {
    try {
      const cachedData = await this.cache.getFromCache(url);
      if (cachedData) {
        return cachedData;
      }
      const occupation = {
        mother: [{ occupation: 'Homemaker' }],
        father: [{ occupation: 'Farmer' }],
      };
      await this.cache.setToCache(url, occupation);
      return occupation;
    } catch (err) {
      if (err.status) {
        throw err;
      }
      throw new HttpException(err, HttpStatus.BAD_REQUEST);
    }
  }

  async stats(userId: number) {
    try {
      const sql = `
  SELECT 
        COALESCE(um.TotalStaff, 0) AS TotalStaff,
        COALESCE(sb.TotalStudents, 0) AS TotalStudents,
        COALESCE(sb.SessionConducted, 0) AS SessionConducted
      FROM
        (SELECT COUNT(id) AS TotalStaff
         FROM usermaster 
         WHERE createdBy = ? AND status = 1) um,
        (SELECT 
            COUNT(DISTINCT studentId) AS TotalStudents,
            COUNT(slotId) AS SessionConducted
         FROM slotbookingmaster as s
          INNER JOIN usermaster AS u ON s.createdBy = u.id
         WHERE  (s.createdBy = ? or s.createdBy = u.id) AND s.status = 1) sb
`;
      const [result] = await this.connection.query(sql, [userId, userId]);
      return {
        staff: result?.TotalStaff,
        students: result?.TotalStudents,
        sessionConducted: result?.SessionConducted,
      };
    } catch (err) {
      if (err.status) {
        throw err;
      }
      throw new HttpException(err, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  async upcomingSession(userId: number, page: number, limit: number) {
    try {
      const offset = calculateOffset(page, limit);

      const baseFrom = ` FROM slotbookingmaster sbm
                              INNER JOIN usermaster um ON um.id = sbm.userId
                              INNER JOIN slottimemaster stm ON stm.id = sbm.slotId 
                              INNER JOIN studentmaster sm ON sm.id = sbm.studentId
                              WHERE sbm.createdBy = ? 
                              AND sbm.STATUS = 0 `;

      // ✅ TOTAL COUNT QUERY
      const countQuery = `SELECT COUNT(*) AS total ${baseFrom}`;
      const totalResult = await this.connection.query(countQuery, [userId]);
      const total = totalResult[0].total;

      // ✅ DATA QUERY WITH PAGINATION
      const dataQuery = `SELECT 
            TRIM(CONCAT(COALESCE(um.firstName,''),' ',COALESCE(um.lastName,''))) AS userName,
            sm.id AS studentId, 
            sm.name AS studentName,
            stm.startTime, 
            stm.endTime, 
            sbm.bookingDate,
            sbm.userId
          ${baseFrom}
          LIMIT ? OFFSET ?
        `;

      const data = await this.connection.query(dataQuery, [
        userId,
        +limit,
        offset,
      ]);

      if (!data.length) {
        return { total, page, limit, data: [] };
      }

      // ✅ Extract unique userIds
      const userIds = [...new Set(data.map((d) => d.userId))];

      const specializationQuery = `
      SELECT usm.userId, sm.name
      FROM userspecializationmapping usm
      INNER JOIN specializationmaster sm 
        ON sm.id = usm.specializationId
      WHERE usm.userId IN (?)
    `;

      const specialization = await this.connection.query(specializationQuery, [
        userIds,
      ]);

      // ✅ Attach to each record
      const updatedData = data.map((item) => {
        const userSpecializations = specialization
          .filter((s) => s.userId === item.userId)
          .map((s) => s.name)
          .join(', ');

        return {
          ...item,
          specialization: userSpecializations,
        };
      });

      return {
        total,
        page,
        limit,
        data: updatedData,
      };
    } catch (err) {
      if (err.status) throw err;
      if (err.response) {
        throw new HttpException(err.response.data.error, err.response.status);
      }
      throw new HttpException(err, HttpStatus.BAD_REQUEST);
    }
  }

  async recentActivity(userId: number) {
    try {
      const todayStart = new Date();
      todayStart.setHours(0, 0, 0, 0);

      const yesterdayStart = new Date(todayStart);
      yesterdayStart.setDate(yesterdayStart.getDate() - 1);

      // ================= TODAY NEW USER ADDED DATA =================
      const todayUserData = await this.userRepository
        .createQueryBuilder('um')
        .innerJoin(EducatorMaster, 'em', 'um.id=em.userid')
        .select([
          'um.id as userId',
          'em.name as name',
          'um.createdAt as dateTime',
        ])
        .where('um.createdBy=:userId', { userId })
        .andWhere('um.createdAt >= :todayStart', { todayStart })
        .orderBy('um.createdAt', 'DESC')
        .limit(1)
        .getRawOne();

      // ================= YESTERDAY NEW USER ADDED DATA =================
      const yesterdayUserData = await this.userRepository
        .createQueryBuilder('um')
        .innerJoin(EducatorMaster, 'em', 'um.id = em.userid')
        .select([
          'um.id as userId',
          'em.name as name',
          'um.createdAt as dateTime',
        ])
        .where('um.createdBy = :userId', { userId })
        .andWhere('um.createdAt >= :yesterdayStart', { yesterdayStart })
        .andWhere('um.createdAt < :todayStart', { todayStart })
        .orderBy('um.createdAt', 'DESC')
        .limit(1)
        .getRawOne();

      // ================= TODAY ASSIGNED DATA =================
      const todayAssignedData = await this.transferMappingRepo
        .createQueryBuilder('tm')
        .innerJoin(EducatorMaster, 'em', 'tm.fromId=em.userId')
        .innerJoin(EducatorMaster, 'emm', 'tm.toId=emm.userId')
        .innerJoin(Student, 'sm', 'tm.studentId=sm.id')
        .select([
          'tm.fromId as fromUserId',
          'em.name AS fromUsername',
          'tm.toId as toUserId',
          'emm.name AS toUsername',
          'tm.studentId as studentId',
          'sm.name AS studentName',
          'tm.createdAt as dateTime',
        ])
        .where('tm.createdAt >= :todayStart', { todayStart })
        .orderBy('tm.createdAt', 'DESC')
        .limit(1)
        .getRawOne();

      // ================= YESTERDAY ASSIGNED DATA =================
      const yesterdayAssignedData = await this.transferMappingRepo
        .createQueryBuilder('tm')
        .innerJoin(EducatorMaster, 'em', 'tm.fromId=em.userId')
        .innerJoin(EducatorMaster, 'emm', 'tm.toId=emm.userId')
        .innerJoin(Student, 'sm', 'tm.studentId=sm.id')
        .select([
          'tm.fromId as fromUserId',
          'em.name AS fromUsername',
          'tm.toId as toUserId',
          'emm.name AS toUsername',
          'tm.studentId as studentId',
          'sm.name AS studentName',
          'tm.createdAt as dateTime',
        ])
        .where('tm.createdAt >= :yesterdayStart', { yesterdayStart })
        .andWhere('tm.createdAt < :todayStart', { todayStart })
        .orderBy('tm.createdAt', 'DESC')
        .limit(1)
        .getRawOne();

      // ================= SPECIALIZATION DATA =================
      const specializationData = await this.specializationMasterRepo
        .createQueryBuilder('sm')
        .innerJoin(
          UserSpecializationMapping,
          'usm',
          'sm.id=usm.specializationId',
        )
        .select([
          'sm.name as SpecializationName',
          'sm.Id as Id',
          'usm.userId as userId',
        ])
        .getRawMany();

      // ================= MAP NEW USER ADDED DATA TO SPECIALIZATION =================
      const attachUserSpecialization = (user: any) => {
        if (!user) return [];

        const specialization = specializationData.filter(
          (s) => s.userId === user.userId,
        );

        return [
          {
            ...user,
            specialization,
          },
        ];
      };

      // ================= MAP ASSIGN DATA TO SPECIALIZATION =================
      const attachAssignSpecialization = (data: any) => {
        if (!data) return [];

        const fromSpecialization = specializationData.filter(
          (s) => s.userId === data.fromUserId,
        );

        const toSpecialization = specializationData.filter(
          (s) => s.userId === data.toUserId,
        );

        return [
          {
            ...data,
            fromUserSpecialization: fromSpecialization,
            toUserSpecialization: toSpecialization,
          },
        ];
      };

      // ================= FINAL RESPONSE =================
      return [
        {
          today: {
            newUserAdded: attachUserSpecialization(todayUserData),
            assigned: attachAssignSpecialization(todayAssignedData),
          },
          yesterday: {
            newUserAdded: attachUserSpecialization(yesterdayUserData),
            assigned: attachAssignSpecialization(yesterdayAssignedData),
          },
        },
      ];
    } catch (error) {
      console.log(error, 'error');
    }
  }
}
