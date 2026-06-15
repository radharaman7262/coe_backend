// import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { CreateAdminDto } from './dto/create-admin.dto';
import { UpdateAdminDto } from './dto/update-admin.dto';
import { randomBytes } from 'crypto';
import * as bcrypt from 'bcrypt';
import * as crypto from 'crypto';
import * as nodemailer from 'nodemailer';
import { CreateStudentDto } from './dto/create-student.dto';
import {
  BadRequestException,
  HttpException,
  HttpStatus,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, Between, DataSource, Not } from 'typeorm';
import axios from 'axios';

import {
  GradeMaster,
  LanguageMaster,
  Student,
  StudentDocumentMapping,
} from '../students/entities/student.entity';
import { StudentCaseManagerMapping } from '../students/entities/student-case-manager-mapping.entity';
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
import dayjs = require('dayjs');
import { AssignSessionDto } from './dto/create-assign-session.dto';
import { CreateStaffDto } from './dto/create-staff.dto';
import {
  RoleMaster,
  SpecializationMaster,
} from '../roles/entities/role.entity';
import { UserTypeMaster } from '../user-type/entities/user-type.entity';
import { EducatorMaster } from '../special-educator/entities/educator.entity';
import { UpdateStaffDto } from './dto/update-staff.dto';
import { cache } from 'src/utils/cache';
import { calculateOffset } from 'src/utils/utils';
import { CenterMaster } from '../center/entities/center.entity';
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
    @InjectRepository(EducatorMaster)
    private readonly educatorRepo: Repository<EducatorMaster>,
    @InjectRepository(UserLanguageMapping)
    private readonly userLanguageRepo: Repository<UserLanguageMapping>,
    @InjectRepository(UserSpecializationMapping)
    private readonly userSpecializationRepo: Repository<UserSpecializationMapping>,
    @InjectRepository(RoleMaster)
    private readonly roleRepo: Repository<RoleMaster>,
    @InjectRepository(GradeMaster)
    private readonly gradeMasterRepo: Repository<GradeMaster>,
    @InjectRepository(SpecializationMaster)
    private readonly specializationMasterRepo: Repository<SpecializationMaster>,
    @InjectRepository(TransferMapping)
    private readonly transferMappingRepo: Repository<TransferMapping>,
    private readonly cache: cache,
    private connection: DataSource,
    @InjectRepository(CenterMaster)
    private readonly centerRepository: Repository<CenterMaster>,
  ) {}

  async createStudent(
    uid: any,
    createStudentDto: CreateStudentDto,
    files: Express.Multer.File[],
  ) {
    try {
      const center = await this.centerRepository.findOne({
        where: { user: { id: uid } as any },
      });
      if (!center) {
        throw new HttpException(
          'You cannot create a student. Please contact the Super Admin to assign a center first.',
          HttpStatus.BAD_REQUEST,
        );
      }
      if (center.status != 1) {
        throw new HttpException(
          'Center is deactivated. Please contact to Super Admin',
          HttpStatus.BAD_REQUEST,
        );
      }

      const existingStudent = await this.studentRepository.findOne({
        where: { name: createStudentDto.name },
      });

      // if (existingStudent) {
      //   throw new HttpException(
      //     `${createStudentDto.name} already exists !`,
      //     HttpStatus.BAD_REQUEST,
      //   );
      // }

      const student = this.studentRepository.create();

      student.name = createStudentDto.name;
      student.gender = createStudentDto.gender;
      student.dob = createStudentDto.dob
        ? new Date(createStudentDto.dob)
        : null;

      student.udiseCode = createStudentDto.udiseCode ?? null;
      student.schoolName = createStudentDto.schoolName ?? null;
      student.schoolType = createStudentDto.schoolType ?? null;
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

      student.grade = createStudentDto.gradeId
        ? ({ id: createStudentDto.gradeId } as any)
        : null;

      student.language = createStudentDto.languageId
        ? ({ id: createStudentDto.languageId } as any)
        : null;
      student.center = center.id ? ({ id: center.id } as any) : null;

      student.status = 1;
      student.createdBy = uid;
      student.schoolType = createStudentDto.schoolType ?? null;
      student.stateId = createStudentDto.stateId ?? null;
      student.stateName = createStudentDto.stateName ?? null;
      student.districtId = createStudentDto.districtId ?? null;
      student.districtName = createStudentDto.districtName ?? null;
      student.blockId = createStudentDto.blockId ?? null;
      student.blockName = createStudentDto.blockName ?? null;
      student.address = createStudentDto.address ?? null;
      student.pincode = createStudentDto.pincode ?? null;

      // Assign case manager directly on student entity
      let caseManagerToAssign = createStudentDto.caseManagerId;
      
      if (!caseManagerToAssign) {
        // Find default Clinical Psychologist (specializationId = 1) created by this center admin
        const defaultCp = await this.userRepository.createQueryBuilder('u')
          .innerJoin('userspecializationmapping', 'usm', 'usm.userId = u.id')
          .where('u.status = :status', { status: 1 })
          .andWhere('u.createdBy = :createdBy', { createdBy: uid })
          .andWhere('usm.specializationId = :specializationId', { specializationId: 1 })
          .getOne();

        caseManagerToAssign = defaultCp ? Number(defaultCp.id) : uid;
      }

      student.caseManager = { id: String(caseManagerToAssign) } as any;

      const savedStudent = await this.studentRepository.save(student);

      // Create case manager mapping
      const mapping = new StudentCaseManagerMapping();
      mapping.student = { id: savedStudent.id } as any;
      mapping.caseManager = { id: String(caseManagerToAssign) } as any;
      mapping.assignedBy = { id: String(uid) } as any;
      mapping.status = 1;
      await this.connection.manager.save(mapping);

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

  async findAllPsychologist(userId: number, search?: string) {
    try {
      const qb = this.userRepository
        .createQueryBuilder('u')
        .innerJoin('educatormaster', 'em', 'em.userId = u.id')
        .innerJoin('userspecializationmapping', 'usm', 'usm.userId = u.id')
        .leftJoin('specializationmaster', 's', 's.id = usm.specializationId')
        .leftJoin('slotbookingmaster', 'sb', 'sb.userId = u.id')
        .where('u.status = :status', { status: 1 })
        .andWhere('usm.specializationId = :specializationId', {
          specializationId: 1,
        })
        .andWhere('em.createdBy = :createdBy', { createdBy: userId });

      if (search) {
        qb.andWhere('em.name LIKE :search', {
          search: `%${search}%`,
        });
      }

      const data = await qb
        .select([
          'u.id AS id',
          // 'u.firstName AS firstName',
          // 'u.lastName AS lastName',
          'em.name as name',
          'u.email AS email',
          'u.phone AS phone',
          "GROUP_CONCAT(DISTINCT CONCAT(s.id, ':', s.name)) AS specializations",
          `COUNT(DISTINCT CASE WHEN sb.status != 1 THEN sb.studentId END) AS assignedStudentsCount`,
        ])
        .groupBy('u.id')
        .getRawMany();

      return data.map((row) => ({
        id: row.id,
        // name: `${row.firstName} ${row.lastName}`,
        name: row.name,
        email: row.email,
        phone: row.phone,
        specializations: row.specializations
          ? row.specializations.split(',').map((sp: string) => {
              const [id, name] = sp.split(':');
              return {
                id: Number(id),
                name: name,
              };
            })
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
          status: Not('1'),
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

      // while (
      //   currentDate.isBefore(end, 'day') ||
      //   currentDate.isSame(end, 'day')
      // ) {
      //   const dateStr = currentDate.format('YYYY-MM-DD');
      //   const bookedSlotIds = bookedMap[dateStr] || [];

      //   const availableSlots = allSlots.filter(
      //     (slot) => !bookedSlotIds.includes(slot.id),
      //   );

      //   response.push({
      //     date: dateStr,
      //     totalSlots: allSlots.length,
      //     bookedSlots: bookedSlotIds.length,
      //     availableSlotsCount: availableSlots.length,
      //     slots: availableSlots.map((slot) => ({
      //       slotId: slot.id,
      //       startTime: slot.startTime,
      //       endTime: slot.endTime,
      //     })),
      //   });

      //   currentDate = currentDate.add(1, 'day');
      // }
      while (
        currentDate.isBefore(end, 'day') ||
        currentDate.isSame(end, 'day')
      ) {
        const dateStr = currentDate.format('YYYY-MM-DD');
        const bookedSlotIds = bookedMap[dateStr] || [];

        const now = new Date(
          new Date().toLocaleString('en-US', {
            timeZone: 'Asia/Kolkata',
          }),
        );
        const todayStr = now.toLocaleDateString('en-CA');

        const availableSlots = allSlots.filter((slot) => {
          //  remove booked slots
          if (bookedSlotIds.includes(slot.id)) return false;

          if (dateStr === todayStr) {
            const slotDateTime = new Date(`${dateStr} ${slot.startTime}`);

            return slotDateTime > now;
          }

          // future dates → allow all
          return true;
        });

        response.push({
          date: dateStr,
          // totalSlots: allSlots.length,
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

      // Get Current Time After Slots
      // const now = dayjs();
      // while (
      //   currentDate.isBefore(end, 'day') ||
      //   currentDate.isSame(end, 'day')
      // ) {
      //   const dateStr = currentDate.format('YYYY-MM-DD');
      //   const bookedSlotIds = bookedMap[dateStr] || [];

      //   // ✅ Filter available slots
      //   const availableSlots = allSlots.filter((slot) => {
      //     // ❌ Remove booked slots
      //     if (bookedSlotIds.includes(slot.id)) return false;

      //     // ✅ If NOT today → show all slots
      //     if (dateStr !== now.format('YYYY-MM-DD')) return true;

      //     // ✅ If TODAY → filter past time slots
      //     const slotStart = dayjs(
      //       `${dateStr} ${slot.startTime}`,
      //       'YYYY-MM-DD HH:mm',
      //     );

      //     // ✔️ Show only current & future slots
      //     return slotStart.isAfter(now) || slotStart.isSame(now);
      //   });

      //   response.push({
      //     date: dateStr,
      //     totalSlots: allSlots.length,
      //     bookedSlots: bookedSlotIds.length,
      //     availableSlotsCount: availableSlots.length,
      //     slots: availableSlots.map((slot) => ({
      //       slotId: slot.id,
      //       startTime: slot.startTime,
      //       endTime: slot.endTime,
      //     })),
      //   });

      //   currentDate = currentDate.add(1, 'day');
      // }

      return response;
    } catch (error) {
      console.error('Availability Error:', error);
      throw new HttpException(
        'Failed to fetch psychologist availability',
        HttpStatus.BAD_REQUEST,
      );
    }
  }

  // STATUS VALUES
  // PENDING: '0'
  // DONE: '1'
  // SCHEDULED: '2'

  async assignSession(
    adminId: number,
    fromSpecializationId: number,
    dto: AssignSessionDto,
  ) {
    const queryRunner = this.connection.createQueryRunner();

    await queryRunner.connect();
    await queryRunner.startTransaction();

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
          status: Not('1'),
        },
      });

      if (existingBooking) {
        throw new HttpException(
          'Slot already booked for this date',
          HttpStatus.BAD_REQUEST,
        );
      }

      // SLOT BOOKING INSERT
      const booking = queryRunner.manager.create(SlotBookingMaster, {
        slot: { id: dto.slotId } as any,
        user: { id: dto.userId } as any,
        student: { id: dto.studentId } as any,
        bookingDate: dto.bookingDate,
        notes: dto.notes ?? null,
        goal: dto.goal ?? null,
        subGoal: dto.subGoal ?? null,
        sessionType: dto.sessionType ?? 1,
        status: '2',
        createdBy: { id: adminId } as any,
        fromSpecializationId: fromSpecializationId,
        toSpecializationId: dto.toSpecializationId,
      });

      const savedBooking = await queryRunner.manager.save(booking);

      // TRANSFER MAPPING INSERT
      const transfer = queryRunner.manager.create(TransferMapping, {
        fromUser: { id: adminId } as any,
        toUser: { id: dto.userId } as any,
        student: { id: dto.studentId } as any,
        createdBy: { id: adminId } as any,
        fromSpecializationId: fromSpecializationId,
        toSpecializationId: dto.toSpecializationId,
      });

      await queryRunner.manager.save(transfer);

      // COMMIT
      await queryRunner.commitTransaction();

      return {
        message: 'Session assigned successfully',
        bookingId: savedBooking.id,
      };
    } catch (error: any) {
      // ROLLBACK
      await queryRunner.rollbackTransaction();

      if (error.status) throw error;

      console.error('Assign Session Error:', error);

      throw new HttpException(
        'Failed to assign session',
        HttpStatus.BAD_REQUEST,
      );
    } finally {
      await queryRunner.release();
    }
  }

  async getStudentList(
    userId: number,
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
        // .leftJoin('usermaster', 'u', 'u.id = sb.userId')
        .leftJoin('educatormaster', 'em', 'em.userid = sb.userId')
        .where('s.createdBy = :createdBy', { createdBy: userId });

      if (status !== undefined && status !== null) {
        if (status == 0) {
          qb.andWhere('(sb.status = 0 OR sb.id IS NULL)');
        } else {
          qb.andWhere('sb.status = :status', { status });
        }
      }
      if (search) {
        qb.andWhere('(s.name LIKE :search OR s.id LIKE :search)', {
          search: `%${search}%`,
        });
      }
      const countQb = qb.clone();

      const totalResult = await countQb.select('COUNT(*) as total').getRawOne();

      const total = totalResult?.total || 0;
      const data = await qb
        .select([
          's.id AS studentId',
          's.name AS studentName',
          's.gender AS gender',
          's.dob AS dob',

          'sb.bookingDate AS sessionDate',
          // 'sb.status AS sessionStatus',
          'COALESCE(sb.status, 0) AS sessionStatus',
          'st.startTime AS startTime',
          'st.endTime AS endTime',

          // 'u.firstName AS psyFirstName',
          // 'u.lastName AS psyLastName',
          'em.name as name',
        ])
        .andWhere(
          '(sb.toSpecializationId = :id OR sb.toSpecializationId IS NULL)',
          { id: 1 },
        )
        .orderBy('sb.bookingDate', 'DESC')
        .limit(limit)
        .offset(offset)
        .getRawMany();

      // const total = await qb.getCount();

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

          // assignedPsychologist: row.psyFirstName
          //   ? `${row.psyFirstName} ${row.psyLastName}`
          //   : null,
          assignedPsychologist: row.name,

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
    const lowercase = 'abcdefghijklmnopqrstuvwxyz';
    const uppercase = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    const digits = '0123456789';
    const special = '!@#$%^&*';

    const allChars = lowercase + uppercase + digits + special;

    // Ensure at least one from each required type
    let password =
      lowercase[Math.floor(Math.random() * lowercase.length)] +
      uppercase[Math.floor(Math.random() * uppercase.length)] +
      digits[Math.floor(Math.random() * digits.length)] +
      special[Math.floor(Math.random() * special.length)];

    // Remaining 6 characters (to make total 10)
    for (let i = 0; i < 6; i++) {
      password += allChars[Math.floor(Math.random() * allChars.length)];
    }

    // Shuffle password so pattern is not predictable
    return password
      .split('')
      .sort(() => Math.random() - 0.5)
      .join('');
  }
  private async sendStaffEmail(email: string, name: string, password: string) {
    const transporter = nodemailer.createTransport({
      host: 'smtp.gmail.com',
      port: 587,
      secure: false,
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASSWORD,
      },
    });

    await transporter.sendMail({
      from: `"Admin" <${process.env.EMAIL_USER}>`,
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
      const centerDetails = await this.centerRepository.findOne({
        where: { user: { id: adminId.toString() } },
      });

      if (!centerDetails) {
        throw new HttpException('First Assign Center', HttpStatus.BAD_REQUEST);
      }
      const existing = await this.userRepository.findOne({
        where: { email: dto.email },
      });

      if (existing) {
        throw new HttpException('Email already exists', HttpStatus.BAD_REQUEST);
      }

      const role = await this.roleRepo.findOne({
        where: { id: String(dto.roleId) },
        relations: ['userType'],
      });

      const plainPassword = this.generatePassword();

      const encryptedPassword = await bcrypt.hash(plainPassword, 10);

      const user = this.userRepository.create({
        email: dto.email,
        phone: dto.phone ?? null,

        password: encryptedPassword,
        status: 1,
        isEmailSent: 0,

        role: { id: dto.roleId } as any,

        userType: { id: role.userType.id } as any,
        createdBy: { id: adminId } as any,
        centerId: { id: centerDetails.id } as any,
      });

      const savedUser = await this.userRepository.save(user);

      const educator = this.educatorRepo.create({
        name: `${dto.name}`,
        gender: dto.gender,
        totalYearExperience: dto.totalYearExperience ?? null,
        status: 1,
        user: { id: savedUser.id } as any,
        createdBy: { id: adminId } as any,
      });

      await this.educatorRepo.save(educator);

      if (dto.languages && dto.languages.length > 0) {
        const languageMappings = dto.languages.map((languageId) => {
          return this.userLanguageRepo.create({
            language: { id: languageId } as any,
            user: { id: savedUser.id } as any,
            createdBy: { id: adminId } as any,
          });
        });

        await this.userLanguageRepo.save(languageMappings);
      }

      if (dto.specializations && dto.specializations.length > 0) {
        const specializationMappings = dto.specializations.map(
          (specializationId) => {
            return this.userSpecializationRepo.create({
              user: { id: savedUser.id } as any,
              specialization: { id: specializationId } as any,
              createdBy: { id: adminId } as any,
            });
          },
        );

        await this.userSpecializationRepo.save(specializationMappings);
      }

      await this.sendStaffEmail(dto.email, dto.name, plainPassword);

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

  async getStaffList(page: number, limit: number, adminId) {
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
        .leftJoin('educatormaster', 'edu', 'edu.userId = u.id')
        .leftJoin('userlanguagemapping', 'ulm', 'ulm.userId = u.id')
        .leftJoin('languagemaster', 'lm', 'lm.id = ulm.languageId')
        .leftJoin('slotbookingmaster', 'sb', 'sb.userId = u.id')
        .where('u.roleId NOT IN (:...excludedRoles)', {
          excludedRoles: [1],
        })
        .andWhere('edu.createdBy = :adminId', { adminId });

      qb.select([
        'u.id AS id',
        'edu.name AS name',
        'edu.gender AS gender',
        'edu.totalYearExperience AS totalYearExperience',
        "GROUP_CONCAT(DISTINCT CONCAT(lm.id, ':', lm.name)) AS languages",
        'u.email AS email',
        'u.phone AS phone',
        'edu.status AS status',
        'r.id AS roleId',
        'r.name AS roleName',
        'spec.id AS specializationId',
        'spec.name AS specializationName',
        'COUNT(DISTINCT sb.studentId) AS assignedStudents',
      ])
        .groupBy('u.id')
        .orderBy('u.createdAt', 'ASC')
        .offset(skip)
        .limit(limit);

      const data = await qb.getRawMany();

      const total = await this.userRepository
        .createQueryBuilder('u')
        .leftJoin('educatormaster', 'edu', 'edu.userId = u.id')
        .where('u.roleId NOT IN (:...excludedRoles)', {
          excludedRoles: [1, 2],
        })
        .andWhere('u.status IN (0,1)')
        .andWhere('edu.createdBy = :adminId', { adminId })
        .getCount();

      return {
        total,
        page,
        limit,
        data: data.map((row) => ({
          id: row.id,
          name: `${row.name}`,
          email: row.email,
          roleId: row.roleId,
          role: row.roleName,
          gender: row.gender,
          totalYearOfExperience: row.totalYearExperience,
          specialist: row.specializationId
            ? [
                {
                  specializationId: Number(row.specializationId),
                  specialization: row.specializationName,
                },
              ]
            : [],

          languages: row.languages
            ? row.languages.split(',').map((lg: string) => {
                const [id, name] = lg.split(':');
                return {
                  languageId: Number(id),
                  language: name,
                };
              })
            : [],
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
        .leftJoin('studentmaster', 'student', 'student.id = sb.studentId')
        .leftJoin('usermaster', 'staff', 'staff.id = sb.userId')
        .leftJoin('educatormaster', 'em', 'em.userId = sb.userId')
        .leftJoin('userspecializationmapping', 'usm', 'usm.userId = staff.id')
        .leftJoin('specializationmaster', 'sm', 'sm.id = usm.specializationId')
        .leftJoin('slottimemaster', 'slot', 'slot.id = sb.slotId')
        .andWhere('sb.createdBy = :userId', { userId });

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
        'em.name as name',
        // 'staff.firstName AS staffFirstName',
        // 'staff.lastName AS staffLastName',
        'slot.startTime AS startTime',
        'slot.endTime AS endTime',
        'GROUP_CONCAT(DISTINCT sm.name) AS specializations',
      ])
        .groupBy('sb.id')
        .orderBy('sb.createdAt', 'ASC')
        .limit(limit)
        .offset(skip);

      const rawData = await qb.getRawMany();

      const data = rawData.map((item) => ({
        studentId: item.studentId,
        sessionId: item.sessionId,
        studentName: item.studentName,
        age: item.dob ? this.calculateAge(item.dob) : null,
        gender: item.gender,
        staffName: item.name,
        // staffName:
        //   `${item.staffFirstName ?? ''} ${item.staffLastName ?? ''}`.trim(),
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
        .leftJoin('studentmaster', 'student', 'student.id = sb.studentId')
        .leftJoin('usermaster', 'staff', 'staff.id = sb.userId')
        .leftJoin('userspecializationmapping', 'usm', 'usm.userId = staff.id')
        .leftJoin('specializationmaster', 'sm', 'sm.id = usm.specializationId')
        .andWhere('sb.createdBy = :userId', { userId });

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

      existingSession.status = '2';

      await this.slotBookingRepo.save(existingSession);

      // FOR TRANSFER MAPPING
      await this.transferMappingRepo
        .createQueryBuilder()
        .update()
        .set({
          toUser: { id: String(dto.userId) } as any,
          fromUser: { id: String(adminId) } as any,
          updatedBy: { id: String(adminId) } as any,
        })
        .where('studentId = :studentId', {
          studentId: dto.studentId,
          userId: adminId,
        })
        .execute();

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

  async getSchoolByUdiseCode(udiseCode: string) {
    try {
      const base_url = process.env.SCHOOL_LIST_BASE_URL;
      const url = `${base_url}${udiseCode}`;

      const response = await axios.get(url);

      return {
        isSuccess: true,
        message: 'School data fetched successfully',
        data: response.data,
      };
    } catch (error: any) {
      console.error(
        'School API Error:',
        error?.response?.data || error.message,
      );

      throw new HttpException(
        'Failed to fetch school data',
        HttpStatus.BAD_REQUEST,
      );
    }
  }

  async getAllLanguages() {
    try {
      const languages = await this.languageRepo.find({
        where: { status: 1 },
        order: { name: 'ASC' },
      });

      if (!languages.length) {
        throw new HttpException(
          'No active languages found',
          HttpStatus.NOT_FOUND,
        );
      }

      return {
        message: 'Languages fetched successfully',
        count: languages.length,
        data: languages,
      };
    } catch (error: any) {
      if (error.status) throw error;

      throw new HttpException(
        'Failed to fetch languages',
        HttpStatus.BAD_REQUEST,
      );
    }
  }

  async updateStatus(id: string, status: number, uid: any) {
    try {
      if (![0, 1].includes(status)) {
        throw new BadRequestException('Invalid status value.');
      }

      const staff = await this.userRepository.findOne({
        where: { id: id },
        relations: ['role'],
      });
      if (!staff) {
        throw new NotFoundException('Staff not found.');
      }
      const educatorStaff = await this.educatorRepo.findOne({
        where: { user: { id: id } },
      });
      if (staff.role.id == '2') {
        if (educatorStaff.status === status) {
          throw new BadRequestException(
            status === 1 ? 'Staff already enabled.' : 'Staff already disabled.',
          );
        }
        educatorStaff.updatedBy = uid;
        educatorStaff.status = status;
        await this.educatorRepo.save(educatorStaff);
        return 'Successfully status updated';
      }

      if (staff.status === status) {
        throw new BadRequestException(
          status === 1 ? 'Staff already enabled.' : 'Staff already disabled.',
        );
      }

      // Update in educator master table
      educatorStaff.status = status;
      staff.updatedBy = uid;
      await this.educatorRepo.save(educatorStaff);

      // update in user master table
      staff.status = status;
      await this.userRepository.save(staff);
      return 'Successfully status updated';
    } catch (error) {
      if (error instanceof HttpException) {
        throw error;
      }
      throw new BadRequestException(error);
    }
  }

  async getStaffById(id: number) {
    try {
      if (!id) {
        throw new HttpException('Staff Id is required', HttpStatus.BAD_REQUEST);
      }

      const qb = this.userRepository
        .createQueryBuilder('u')
        .leftJoin('rolemaster', 'r', 'r.id = u.roleId')
        .leftJoin('educatormaster', 'e', 'e.userId = u.id')
        .leftJoin('userlanguagemapping', 'ulm', 'ulm.userId = u.id')
        .leftJoin('languagemaster', 'lang', 'lang.id = ulm.languageId')
        .leftJoin('userspecializationmapping', 'usm', 'usm.userId = u.id')
        .leftJoin(
          'specializationmaster',
          'spec',
          'spec.id = usm.specializationId',
        )
        .where('u.id = :id', { id })
        .andWhere('u.roleId NOT IN (:...excludedRoles)', {
          excludedRoles: [1],
        })
        .andWhere('u.status IN (0,1)');

      qb.select([
        'u.id AS id',
        'u.email AS email',
        'u.phone AS phone',
        'u.status AS userStatus',

        'r.name AS roleName',

        'e.name AS name',
        'e.gender AS gender',
        'e.totalYearExperience AS totalYearExperience',
        'e.status AS educatorStatus',

        'GROUP_CONCAT(DISTINCT lang.name) AS languages',
        'GROUP_CONCAT(DISTINCT spec.name) AS specializations',
      ]).groupBy('u.id');

      const staff = await qb.getRawOne();

      if (!staff) {
        throw new HttpException('Staff not found', HttpStatus.NOT_FOUND);
      }

      return {
        id: staff.id,
        name: staff.name,
        email: staff.email,
        phone: staff.phone,
        role: staff.roleName,
        gender: staff.gender,
        totalYearExperience: staff.totalYearExperience,
        languages: staff.languages ? staff.languages.split(',') : [],
        specializations: staff.specializations
          ? staff.specializations.split(',')
          : [],
        status: staff.userStatus,
      };
    } catch (error: any) {
      throw new HttpException(
        error?.message || 'Failed to fetch staff details',
        error?.status || HttpStatus.BAD_REQUEST,
      );
    }
  }

  async updateStaff(
    adminId: number,
    updateStaffDto: UpdateStaffDto,
    id: string,
  ) {
    try {
      const existingUser = await this.userRepository.findOne({
        where: { id },
      });

      const existingEmail = await this.userRepository.findOne({
        where: {
          email: updateStaffDto.email,
          id: Not(id),
        },
      });

      if (existingEmail) {
        throw new Error('Email already exists for another user');
      }

      const newSpecializationId = updateStaffDto.specializations?.[0];

      // 1. Count assigned students
      const studentMappedCount = await this.slotBookingRepo.count({
        where: { user: { id: id as any } },
      });

      if (studentMappedCount > 0) {
        // 2. Get existing specialization
        const existingMapping = await this.userSpecializationRepo
          .createQueryBuilder('usm')
          .select('usm.specializationId', 'specializationId')
          .where('usm.userId = :userId', { userId: id })
          .getRawOne();

        const existingSpecializationId = existingMapping?.specializationId;

        // 3. Compare
        if (
          existingSpecializationId &&
          Number(existingSpecializationId) !== Number(newSpecializationId)
        ) {
          throw new Error(
            'You cannot update specialization. Students are already mapped with current specialization.',
          );
        }
      }

      const userUpdateData: any = {};

      if (updateStaffDto.email) userUpdateData.email = updateStaffDto.email;
      if (updateStaffDto.phone !== undefined)
        userUpdateData.phone = updateStaffDto.phone;
      if (updateStaffDto.roleId)
        userUpdateData.role = { id: updateStaffDto.roleId } as any;

      userUpdateData.updatedBy = { id: adminId } as any;

      if (Object.keys(userUpdateData).length > 0) {
        await this.userRepository.update({ id }, userUpdateData);
      }

      // UPDATE EDUCATOR TABLE

      const educatorUpdateData: any = {};

      if (updateStaffDto.name) educatorUpdateData.name = updateStaffDto.name;
      if (updateStaffDto.gender)
        educatorUpdateData.gender = updateStaffDto.gender;
      if (updateStaffDto.totalYearExperience !== undefined)
        educatorUpdateData.totalYearExperience =
          updateStaffDto.totalYearExperience;

      educatorUpdateData.updatedBy = { id: adminId } as any;

      if (Object.keys(educatorUpdateData).length > 0) {
        await this.educatorRepo.update({ user: { id } }, educatorUpdateData);
      }

      // UPDATE LANGUAGES

      if (updateStaffDto.languages) {
        await this.userLanguageRepo.delete({
          user: { id },
        });

        if (updateStaffDto.languages.length > 0) {
          const languageMappings = updateStaffDto.languages.map((languageId) =>
            this.userLanguageRepo.create({
              user: { id } as any,
              language: { id: languageId } as any,
              createdBy: { id: adminId } as any,
            }),
          );

          await this.userLanguageRepo.save(languageMappings);
        }
      }

      // UPDATE SPECIALIZATIONS

      if (updateStaffDto.specializations) {
        await this.userSpecializationRepo.delete({
          user: { id },
        });

        if (updateStaffDto.specializations.length > 0) {
          const specializationMappings = updateStaffDto.specializations.map(
            (specializationId) =>
              this.userSpecializationRepo.create({
                user: { id } as any,
                specialization: { id: specializationId } as any,
                createdBy: { id: adminId } as any,
              }),
          );

          await this.userSpecializationRepo.save(specializationMappings);
        }
      }

      return {
        message: 'Staff updated successfully',
      };
    } catch (error: any) {
      console.error('Update Staff Error:', error);
      throw new HttpException(
        error?.message || 'Failed to update staff',
        error?.status || HttpStatus.BAD_REQUEST,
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
    } catch (err: any) {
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
    } catch (err: any) {
      if (err.status) {
        throw err;
      }
      throw new HttpException(err, HttpStatus.BAD_REQUEST);
    }
  }

  async stats(userId: number) {
    try {
      //       const sql = `
      //   SELECT
      //         COALESCE(um.TotalStaff, 0) AS TotalStaff,
      //         COALESCE(sb.TotalStudents, 0) AS TotalStudents,
      //         COALESCE(sb.SessionConducted, 0) AS SessionConducted
      //       FROM
      //         (SELECT COUNT(id) AS TotalStaff
      //          FROM usermaster
      //          WHERE createdBy = ? AND status = 1) um,
      //         (SELECT
      //             COUNT(DISTINCT studentId) AS TotalStudents,
      //             COUNT(slotId) AS SessionConducted
      //          FROM slotbookingmaster as s
      //           INNER JOIN usermaster AS u ON s.createdBy = u.id
      //          WHERE  (s.createdBy = ? or s.createdBy = u.id) AND s.status = 1) sb
      // `;
      const sql = ` SELECT 
        COALESCE(um.TotalStaff, 0) AS TotalStaff,
        COALESCE(sm.TotalStudents, 0) AS TotalStudents,
        COALESCE(sb.SessionConducted, 0) AS SessionConducted
      FROM
        (SELECT COUNT(id) AS TotalStaff
         FROM usermaster 
         WHERE createdBy = ? AND status = 1) um,
			(SELECT COUNT(id) AS TotalStudents
         FROM studentmaster sm 
			WHERE sm.createdBy = ? AND status = 1) sm,
        (SELECT COUNT(sbm.id) AS SessionConducted  FROM studentmaster sm 
					INNER JOIN slotbookingmaster sbm ON sbm.studentId = sm.id AND sbm.status = 1
					WHERE sm.createdBy = ?) sb;`;
      const [result] = await this.connection.query(sql, [
        userId,
        userId,
        userId,
      ]);
      return {
        staff: result?.TotalStaff,
        students: result?.TotalStudents,
        sessionConducted: result?.SessionConducted,
      };
    } catch (err: any) {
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
                              Inner Join educatormaster em on em.userId = um.id
                              WHERE sbm.createdBy = ? 
                              AND sbm.STATUS = 2 `;
      // ✅ TOTAL COUNT QUERY
      const countQuery = `SELECT COUNT(*) AS total ${baseFrom}`;
      const totalResult = await this.connection.query(countQuery, [userId]);
      const total = totalResult[0].total;

      // ✅ DATA QUERY WITH PAGINATION
      const dataQuery = `SELECT 
            -- TRIM(CONCAT(COALESCE(um.firstName,''),' ',COALESCE(um.lastName,''))) AS userName,
            em.name as userName,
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
    } catch (err: any) {
      if (err.status) throw err;
      if (err.response) {
        throw new HttpException(err.response.data.error, err.response.status);
      }
      throw new HttpException(err, HttpStatus.BAD_REQUEST);
    }
  }

  async recentActivity(userId: number) {
    try {
      const today = new Date().toISOString().split('T')[0];

      const yesterday = new Date();
      yesterday.setDate(yesterday.getDate() - 1);

      const yesterdayDate = yesterday.toISOString().split('T')[0];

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
        .andWhere('DATE(um.createdAt) = :today', { today })
        .orderBy('um.id', 'DESC')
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
        .andWhere('DATE(um.createdAt) = :yesterdayDate', { yesterdayDate })
        .orderBy('um.id', 'DESC')
        .limit(1)
        .getRawOne();

      // ================= TODAY ASSIGNED DATA =================
      const todayAssignedData = await this.transferMappingRepo
        .createQueryBuilder('tm')
        .innerJoin(EducatorMaster, 'em', 'tm.fromId=em.userId')
        .innerJoin(EducatorMaster, 'emm', 'tm.toId=emm.userId')
        .innerJoin(Student, 'sm', 'tm.studentId=sm.id')
        .innerJoin(UserMaster, 'um', 'tm.createdBy=um.id')
        .select([
          'tm.fromId as fromUserId',
          'em.name AS fromUsername',
          'tm.toId as toUserId',
          'emm.name AS toUsername',
          'tm.studentId as studentId',
          'sm.name AS studentName',
          'tm.createdAt as dateTime',
        ])
        .where('DATE(tm.createdAt) = :today', { today })
        .andWhere('(um.id = :userId OR um.createdBy = :userId)', { userId })
        .orderBy('tm.id', 'DESC')
        .limit(1)
        .getRawOne();

      // ================= YESTERDAY ASSIGNED DATA =================
      const yesterdayAssignedData = await this.transferMappingRepo
        .createQueryBuilder('tm')
        .innerJoin(EducatorMaster, 'em', 'tm.fromId=em.userId')
        .innerJoin(EducatorMaster, 'emm', 'tm.toId=emm.userId')
        .innerJoin(Student, 'sm', 'tm.studentId=sm.id')
        .innerJoin(UserMaster, 'um', 'tm.createdBy=um.id')
        .select([
          'tm.fromId as fromUserId',
          'em.name AS fromUsername',
          'tm.toId as toUserId',
          'emm.name AS toUsername',
          'tm.studentId as studentId',
          'sm.name AS studentName',
          'tm.createdAt as dateTime',
        ])
        .where('DATE(tm.createdAt) = :yesterdayDate', { yesterdayDate })
        .andWhere('(um.id = :userId OR um.createdBy = :userId)', { userId })
        .orderBy('tm.id', 'DESC')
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
    } catch (err: any) {
      if (err.status) throw err;
      if (err.response) {
        throw new HttpException(err.response.data.error, err.response.status);
      }
      throw new HttpException(err, HttpStatus.BAD_REQUEST);
    }
  }
}
