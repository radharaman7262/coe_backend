import {
  BadRequestException,
  HttpException,
  HttpStatus,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { CreateCenterDto } from './dto/create-center.dto';
import { UpdateCenterDto } from './dto/update-center.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Connection, Not, QueryRunner, Repository } from 'typeorm';
import { CenterMaster } from './entities/center.entity';
import {
  CreateCenterAdminDto,
  UpdateCenterAdminDto,
} from './dto/create-center-admin.dto';
import {
  UserMaster,
  UserSpecializationMapping,
} from '../users/entities/user.entity';
import * as nodemailer from 'nodemailer';
import * as bcrypt from 'bcrypt';
import {
  RoleMaster,
  SpecializationMaster,
} from '../roles/entities/role.entity';
import { Role, StatusType } from 'src/utils/enums';
import { calculateOffset } from 'src/utils/utils';
import {
  centerAdminListCountQuery,
  centerAdminListQuery,
} from 'src/utils/rawQueries';
import { EducatorMaster } from '../special-educator/entities/educator.entity';
import { UserMasterHistory } from '../users/entities/usermasterhistory.entity';
import { SlotBookingMaster } from '../slots/entities/slot.entity';

@Injectable()
export class CenterService {
  constructor(
    @InjectRepository(CenterMaster)
    private readonly centerMasterRepository: Repository<CenterMaster>,
    @InjectRepository(UserMaster)
    private readonly userMasterRepository: Repository<UserMaster>,
    @InjectRepository(UserSpecializationMapping)
    private readonly userSpecializationMappingRepository: Repository<UserSpecializationMapping>,
    @InjectRepository(RoleMaster)
    private readonly roleMasterRepository: Repository<RoleMaster>,
    @InjectRepository(EducatorMaster)
    private readonly educatorMasterRepository: Repository<EducatorMaster>,
    @InjectRepository(SlotBookingMaster)
    private readonly slotBookingRepository: Repository<SlotBookingMaster>,
    private connection: Connection,
  ) {}

  async centerList(page: number, limit: number, search?: string) {
    try {
      const offset = calculateOffset(page, limit);

      const query = this.centerMasterRepository
        .createQueryBuilder('cm')
        .leftJoin('usermaster', 'um', 'um.id = cm.userId')
        .select([
          'cm.id AS centerId',
          'cm.name AS name',
          'cm.address AS address',
          'cm.phone AS phone',
          'cm.status AS status',
          'cm.userId AS adminId',
          "CONCAT(um.firstName, ' ', COALESCE(um.lastName, '')) AS centerAdmin",
          'um.email AS email',
        ])
        .limit(limit)
        .offset(offset);

      // Search by center name OR center id
      if (search) {
        query.andWhere('(cm.name LIKE :search OR cm.id = :idSearch)', {
          search: `%${search}%`,
          idSearch: Number(search) || 0,
        });
      }
      const center = await query.getRawMany();
      const total = await query.getCount();

      return {
        results: center,
        page: page,
        limit: limit,
        totalCount: total,
      };
    } catch (err) {
      if (err.status) throw err;
      throw new HttpException(err.message || err, HttpStatus.BAD_REQUEST);
    }
  }

  //For Create Admin Center Dropdown List
  async centerListDropdown(search?: string) {
    try {
      const query = this.centerMasterRepository
        .createQueryBuilder('cm')
        .leftJoin('usermaster', 'um', 'um.id = cm.userId')
        .where('cm.status = :status', { status: 1 })
        // .andWhere('cm.userId IS NULL')
        .andWhere(
          `cm.userId IS NULL
          OR ( um.status = :inactiveStatus)`,
          { inactiveStatus: StatusType.Inactive },
        ) // updated this andWhere condition so that center dropdown in create admin also shows the centers whose admins are deactivated.
        .select(['cm.id AS centerId', 'cm.name AS name']);

      // Search by center name
      if (search) {
        query.andWhere('cm.name LIKE :search', {
          search: `%${search}%`,
        });
      }
      return await query.getRawMany();
    } catch (err) {
      if (err.status) throw err;
      throw new HttpException(err.message || err, HttpStatus.BAD_REQUEST);
    }
  }

  async centerAdminList(search?: string) {
    try {
      const query = this.userMasterRepository
        .createQueryBuilder('um')
        .innerJoin('rolemaster', 'rm', 'rm.id = um.roleId')
        .select([
          'um.id AS userId',
          "CONCAT(um.firstName, ' ', COALESCE(um.lastName, '')) AS fullName",
        ])
        .where('rm.name = :roleName', { roleName: Role.CenterAdmin })
        .andWhere('um.status = :status', { status: StatusType.Active })
        .andWhere('um.centerId IS NULL');

      if (search) {
        query.andWhere("CONCAT(um.firstName, ' ', um.lastName) LIKE :search", {
          search: `%${search}%`,
        });
      }

      const admin = await query.getRawMany();
      return admin;
    } catch (err) {
      if (err.status) throw err;
      throw new HttpException(err.message || err, HttpStatus.BAD_REQUEST);
    }
  }

  // For Center Admin Table View

  async centerAdminListWithPagination(
    page: number,
    limit: number,
    search?: string,
  ) {
    try {
      const startRow = (page - 1) * limit + 1;
      const endRow = page * limit;

      let listQuery = centerAdminListQuery;
      let countQuery = centerAdminListCountQuery;

      const listParams: any[] = [];
      const countParams: any[] = [];

      if (search) {
        const searchCondition = `
        AND (
          CONCAT(um.firstName, ' ', COALESCE(um.lastName, '')) LIKE ?
          OR um.id = ?
        )
      `;

        listQuery = listQuery.replace(
          '/**SEARCH_CONDITION**/',
          searchCondition,
        );
        countQuery = countQuery.replace(
          '/**SEARCH_CONDITION**/',
          searchCondition,
        );

        listParams.push(`%${search}%`, Number(search) || 0);
        countParams.push(`%${search}%`, Number(search) || 0);
      } else {
        listQuery = listQuery.replace('/**SEARCH_CONDITION**/', '');
        countQuery = countQuery.replace('/**SEARCH_CONDITION**/', '');
      }

      // row range params
      listParams.push(startRow, endRow);

      const results = await this.connection.query(listQuery, listParams);
      const countResult = await this.connection.query(countQuery, countParams);

      const totalCount = Number(countResult[0]?.count || 0);

      const resultMap = {};

      for (const item of results) {
        if (!resultMap[item.id]) {
          resultMap[item.id] = {
            id: item.id,
            firstName: item.firstName,
            lastName: item.lastName,
            phone: item.phone,
            email: item.email,
            roleId: item.roleId,
            roleName: item.roleName,
            specialization: [],
            centerId: item.centerId,
            centerName: item.centerName,
            status: item.status,
          };
        }

        // Add specialization (avoid duplicates)
        if (item.specializationId && item.specializationName) {
          const exists = resultMap[item.id].specialization.some(
            (s) => s.specializationId === item.specializationId,
          );

          if (!exists) {
            resultMap[item.id].specialization.push({
              specializationId: item.specializationId,
              specializationName: item.specializationName,
            });
          }
        }
      }
      return {
        results: Object.values(resultMap),
        page: page,
        limit: limit,
        totalCount: totalCount,
      };
    } catch (err) {
      if (err.status) throw err;
      throw new HttpException(err.message || err, HttpStatus.BAD_REQUEST);
    }
  }

  async centerById(id: string) {
    try {
      const center = await this.centerMasterRepository
        .createQueryBuilder('cm')
        .leftJoin('usermaster', 'um', 'um.id = cm.userId')
        .select([
          'cm.id AS centerId',
          'cm.name AS name',
          'cm.address AS address',
          'cm.phone AS phone',
          'cm.userId AS adminId',
          "CONCAT(um.firstName, ' ', COALESCE(um.lastName, '')) AS centerAdmin",
        ])
        .where('cm.id = :centerId', { centerId: id })
        .andWhere('cm.status = :status', { status: StatusType.Active })
        .getRawOne();
      return center;
    } catch (err) {
      if (err.status) throw err;
      throw new HttpException(err.message || err, HttpStatus.BAD_REQUEST);
    }
  }

  async create(uid: any, createCenterDto: CreateCenterDto) {
    try {
      const existingCenter = await this.centerMasterRepository.findOne({
        where: { name: createCenterDto.name },
      });
      if (createCenterDto.adminId) {
        const adminAssignedExists = await this.centerMasterRepository.findOne({
          where: {
            user: { id: createCenterDto.adminId },
          },
        });
        if (adminAssignedExists) {
          throw new BadRequestException('Admin already assigned');
        }
      }

      if (existingCenter) {
        throw new HttpException(
          `${createCenterDto.name} already exists !`,
          HttpStatus.BAD_REQUEST,
        );
      }

      const centerInstance =
        this.centerMasterRepository.create(createCenterDto);
      centerInstance.name = createCenterDto.name;
      centerInstance.address = createCenterDto.address;
      centerInstance.phone = createCenterDto.phone;
      centerInstance.user = {
        id:
          createCenterDto.adminId && createCenterDto.adminId.trim() !== ''
            ? createCenterDto.adminId
            : null,
      } as any;
      centerInstance.createdBy = uid;
      await this.centerMasterRepository.save(centerInstance);
      return 'Center created successfully';
    } catch (err) {
      if (err.status) {
        throw err;
      }
      throw new HttpException(err, HttpStatus.BAD_REQUEST);
    }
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
      subject: 'Your Admin Account Credentials',
      html: `
        <p>Hello <b>${name}</b>,</p>
        <p>Your account has been created.</p>
        <p><b>Username:</b> ${email}</p>
        <p><b>Password:</b> ${password}</p>
        <p>Please change your password after login.</p>
      `,
    });
  }

  async centerAdmin(uid: any, createCenterAdminDto: CreateCenterAdminDto) {
    const queryRunner = this.connection.createQueryRunner();

    await queryRunner.connect();
    await queryRunner.startTransaction();

    try {
      //  Check existing user by email
      const existingCenterAdmin = await queryRunner.manager.findOne(
        UserMaster,
        {
          where: { email: createCenterAdminDto.email },
        },
      );

      if (existingCenterAdmin) {
        throw new HttpException(
          `${createCenterAdminDto.email} already exists!`,
          HttpStatus.BAD_REQUEST,
        );
      }
      if (createCenterAdminDto.centerId) {
        const user = await queryRunner.manager.findOne(UserMaster, {
          where: {
            centerId: { id: createCenterAdminDto.centerId },
            role: { id: createCenterAdminDto.roleId },
          },
          relations: ['role', 'userType', 'centerId'],
        });
        if (user && user.status == 1) {
          throw new HttpException(
            'Admin already active for this center.',
            HttpStatus.BAD_REQUEST,
          );
        }
        // If the existing user is inactive, we can allow creating a new admin for the center and call this fuction to update the existing the data.
        if (user && user.status == 0) {
          // Save the old user Data in history table before update
          await this.saveUserHistoryMapping(queryRunner, user, uid);

          // Check if specialization Id is for center-admin then not update/create in user specialization mapping
          // If specialization Id is != center-admin
          // then check the existing user specialization mapping
          // if same specializationId  then not update/create else create new record in user specialization mapping
          // and update also usermaster data
          //  Generate random 8-character password
          const randomPassword = this.generatePassword();

          //  Hash password
          const hashedPassword = await bcrypt.hash(randomPassword, 10);
          // update usermaster
          user.firstName = createCenterAdminDto.firstName;
          user.lastName = createCenterAdminDto.lastName;
          user.email = createCenterAdminDto.email;
          user.phone = createCenterAdminDto.phone;
          user.status = 1;
          user.updatedBy = { id: uid } as UserMaster;
          user.password = hashedPassword;

          await queryRunner.manager.save(UserMaster, user);

          // handle specialization mapping
          await this.handleUserSpecializationMapping(
            queryRunner,
            Number(user.id),
            Number(createCenterAdminDto.specializationId),
            Number(uid),
            7,
          );

          await queryRunner.commitTransaction();
          await this.sendStaffEmail(
            createCenterAdminDto.email,
            `${createCenterAdminDto.firstName} ${createCenterAdminDto.lastName}`,
            randomPassword,
          );
          return {
            message: 'Center admin created successfully',
            tempPassword: randomPassword, // send via email/SMS
          };
        }
      }

      // Get UserTypeId
      const role = await queryRunner.manager.findOne(RoleMaster, {
        where: { id: createCenterAdminDto.roleId },
        relations: ['userType'],
      });

      //  Generate random 8-character password
      const randomPassword = this.generatePassword();

      //  Hash password
      const hashedPassword = await bcrypt.hash(randomPassword, 10);

      //  Save user in usermaster
      const user = queryRunner.manager.create(UserMaster, {
        firstName: createCenterAdminDto.firstName,
        lastName: createCenterAdminDto.lastName,
        phone: createCenterAdminDto.phone,
        email: createCenterAdminDto.email,
        role: { id: createCenterAdminDto.roleId } as any,
        userType: { id: role.userType.id } as any,
        password: hashedPassword,
        createdBy: uid,
        centerId: { id: createCenterAdminDto.centerId } as any,
        isAdmin: 1,
      });

      const savedUser = await queryRunner.manager.save(UserMaster, user);

      // Save specialization mapping
      // If Specialization Id is != center-admin then not create a staff
      if (
        createCenterAdminDto.specializationId &&
        createCenterAdminDto.specializationId != '7'
      ) {
        const specializationEntities = queryRunner.manager.create(
          UserSpecializationMapping,
          {
            user: { id: savedUser.id } as any,
            specialization: {
              id: createCenterAdminDto.specializationId,
            } as any,
            createdBy: { id: savedUser.id },
          },
        );
        const educator = queryRunner.manager.create(EducatorMaster, {
          name: `${createCenterAdminDto.firstName} ${createCenterAdminDto.lastName || ''}`.trim(),
          status: 1,
          user: { id: savedUser.id },
          createdBy: { id: savedUser.id },
        });

        await queryRunner.manager.save(EducatorMaster, educator);

        await queryRunner.manager.save(
          UserSpecializationMapping,
          specializationEntities,
        );
      }
      //  Center mapping validation & update
      if (createCenterAdminDto.centerId) {
        const center: any = await queryRunner.manager.findOne(CenterMaster, {
          where: { id: createCenterAdminDto.centerId },
          relations: ['user'],
        });

        if (!center) {
          throw new HttpException('Center not found', HttpStatus.BAD_REQUEST);
        }
        if (center.user) {
          throw new HttpException(
            'Center already mapped with another admin',
            HttpStatus.BAD_REQUEST,
          );
        }

        center.user = { id: savedUser.id } as any;
        center.updatedBy = uid;

        await queryRunner.manager.save(CenterMaster, center);
      }

      //------------------- Send Email Will be implement is Pending for development----------------------------------

      // Commit transaction
      await queryRunner.commitTransaction();

      await this.sendStaffEmail(
        createCenterAdminDto.email,
        `${createCenterAdminDto.firstName} ${createCenterAdminDto.lastName}`,
        randomPassword,
      );

      return {
        message: 'Center admin created successfully',
        tempPassword: randomPassword, // send via email/SMS
      };
    } catch (err) {
      // Rollback on error
      if (queryRunner.isTransactionActive) {
        await queryRunner.rollbackTransaction();
      }

      if (err.status) {
        throw err;
      }

      throw new HttpException(
        err.message || 'Something went wrong',
        HttpStatus.BAD_REQUEST,
      );
    } finally {
      await queryRunner.release();
    }
  }

  // Save In UserMasterHistory
  async saveUserHistoryMapping(
    queryRunner: QueryRunner,
    user: UserMaster,
    uid: number,
  ): Promise<UserMasterHistory> {
    const userId = Number(user.id);

    let history = await queryRunner.manager.findOne(UserMasterHistory, {
      where: { userId },
    });

    if (history) {
      // update existing row
      history.roleId = user.role?.id ? Number(user.role.id) : null;
      history.userTypeId = user.userType?.id ? Number(user.userType.id) : null;
      history.firstName = user.firstName ?? null;
      history.lastName = user.lastName ?? null;
      history.email = user.email ?? null;
      history.phone = user.phone ?? null;
      history.password = user.password ?? null;
      history.isEmailSent = user.isEmailSent ?? 0;
      history.status = user.status ?? 1;
      history.token = user.token ?? null;
      history.centerId = user.centerId?.id ? Number(user.centerId.id) : null;
      history.isAdmin = user.isAdmin ?? 0;
      history.createdBy = user.createdBy?.id ? Number(user.createdBy.id) : null;
      history.updatedBy = uid
        ? Number(uid)
        : user.updatedBy?.id
          ? Number(user.updatedBy.id)
          : null;
    } else {
      // insert new row
      history = new UserMasterHistory();
      history.userId = userId;
      history.roleId = user.role?.id ? Number(user.role.id) : null;
      history.userTypeId = user.userType?.id ? Number(user.userType.id) : null;
      history.firstName = user.firstName ?? null;
      history.lastName = user.lastName ?? null;
      history.email = user.email ?? null;
      history.phone = user.phone ?? null;
      history.password = user.password ?? null;
      history.isEmailSent = user.isEmailSent ?? 0;
      history.status = user.status ?? 1;
      history.token = user.token ?? null;
      history.centerId = user.centerId?.id ? Number(user.centerId.id) : null;
      history.isAdmin = user.isAdmin ?? 0;
      history.createdBy = user.createdBy?.id ? Number(user.createdBy.id) : null;
      history.updatedBy = uid
        ? Number(uid)
        : user.updatedBy?.id
          ? Number(user.updatedBy.id)
          : null;
    }

    return await queryRunner.manager.save(UserMasterHistory, history);
  }
  // Handle User Specialization Mapping
  async handleUserSpecializationMapping(
    queryRunner: QueryRunner,
    userId: number,
    specializationId: number,
    uid: number,
    centerAdminSpecializationId: number, // pass your center admin specialization id
  ): Promise<void> {
    // 1. If specialization is center-admin, skip mapping
    if (Number(specializationId) == Number(centerAdminSpecializationId)) {
      return;
    }

    // 2. Check if same specialization already exists for this user
    const existingMapping = await queryRunner.manager.findOne(
      UserSpecializationMapping,
      {
        where: {
          user: { id: userId.toString() },
          specialization: { id: specializationId.toString() },
        },
        relations: ['user', 'specialization'],
      },
    );

    // 3. If already exists, do nothing
    if (existingMapping) {
      return;
    }

    // 4. Else create new specialization mapping
    const specializationMapping = new UserSpecializationMapping();
    specializationMapping.user = { id: userId.toString() } as UserMaster;
    specializationMapping.specialization = {
      id: specializationId.toString(),
    } as SpecializationMaster;
    specializationMapping.createdBy = { id: uid.toString() } as UserMaster;
    specializationMapping.updatedBy = { id: uid.toString() } as UserMaster;

    await queryRunner.manager.save(
      UserSpecializationMapping,
      specializationMapping,
    );
  }

  async updateStatusbk(id: string, status: number, uid: any) {
    try {
      if (![0, 1].includes(status)) {
        throw new BadRequestException('Invalid status value.');
      }
      const center = await this.centerMasterRepository.findOne({
        where: { id },
        relations: ['user'], // 👈 load user directly
      });

      if (!center) {
        throw new NotFoundException('Center not found.');
      }

      // ✅ Check if center has users and if they are active status
      if (center.user) {
        if (center.user.status == 1 && status == 0) {
          throw new BadRequestException('Center admin is active.');
        } else if (center.user.status == 0 && status == 1) {
          throw new BadRequestException('Center admin is disabled.');
        }
      }

      if (center.status === status) {
        throw new BadRequestException(
          status === 1 ? 'Center already enabled.' : 'Center already disabled.',
        );
      }

      center.status = status;
      center.updatedBy = uid;

      await this.centerMasterRepository.save(center);
      return 'Successfully status updated';
    } catch (error) {
      if (error instanceof HttpException) {
        throw error;
      }
      throw new BadRequestException(error);
    }
  }
  async updateStatus(id: string, status: number, uid: any) {
    try {
      if (![0, 1].includes(status)) {
        throw new BadRequestException('Invalid status value.');
      }
      // Load center with user relation to check admin status

      const center = await this.centerMasterRepository.findOne({
        where: { id },
        relations: ['user'],
      });

      if (!center) {
        throw new NotFoundException('Center not found.');
      }

      if (center.user) {
        // ❌ Admin ACTIVE → cannot deactivate center
        if (center.user.status === 1 && status === 0) {
          throw new BadRequestException(
            'Cannot deactivate center because admin is active.',
          );
        }

        // ❌ Admin INACTIVE → cannot activate center
        if (center.user.status === 0 && status === 1) {
          throw new BadRequestException(
            'Please activate admin first to activate center.',
          );
        }
      }

      // ✅ Same status check
      if (center.status === status) {
        throw new BadRequestException(
          status === 1 ? 'Center already active.' : 'Center already inactive.',
        );
      }

      // ✅ Update
      center.status = status;
      center.updatedBy = uid;

      await this.centerMasterRepository.save(center);

      return 'Center status updated successfully';
    } catch (error) {
      if (error instanceof HttpException) {
        throw error;
      }
      throw new BadRequestException(error.message);
    }
  }

  async updateCenter(
    id: string,
    updateCenterDto: UpdateCenterDto,
    tokenDetails: any,
  ) {
    try {
      const center = await this.centerMasterRepository.findOne({
        where: { id: id },
        relations: ['user'],
      });
      if (!center) {
        throw new HttpException('No Center Found', HttpStatus.NOT_FOUND);
      }

      if (center.user && updateCenterDto.adminId != center.user.id) {
        throw new HttpException(
          'You, can not update this center. Please, contact to super admin',
          HttpStatus.NOT_FOUND,
        );
      }

      const adminAssignedExists = await this.centerMasterRepository.findOne({
        where: {
          user: { id: updateCenterDto.adminId },
          id: Not(id),
        },
      });

      if (adminAssignedExists) {
        throw new BadRequestException('Admin already assigned');
      }

      const centerDetails = await this.centerMasterRepository.findOne({
        where: {
          id: Not(id),
          name: updateCenterDto.name,
        },
      });

      if (centerDetails) {
        throw new HttpException(
          'A Center with same details already exists.',
          HttpStatus.BAD_REQUEST,
        );
      }

      center.name = updateCenterDto.name ?? center.name;
      center.address = updateCenterDto.address ?? center.address;
      center.phone = updateCenterDto.phone ?? center.phone;
      center.user = updateCenterDto.adminId
        ? ({ id: updateCenterDto.adminId } as any)
        : null;
      center.updatedBy = tokenDetails.userId ?? null;

      await this.centerMasterRepository.save(center);
      return 'Update successfully';
    } catch (err) {
      if (err.status) {
        throw err;
      }
      throw new HttpException(err, HttpStatus.BAD_REQUEST);
    }
  }

  async centerAdminDetailsById(id: string) {
    try {
      const centerAdmin = await this.userMasterRepository
        .createQueryBuilder('um')
        .innerJoin('rolemaster', 'rm', 'rm.id = um.roleId')
        .innerJoin('userspecializationmapping', 'usm', 'usm.userId = um.id')
        .innerJoin(
          'specializationmaster',
          'usma',
          'usma.id = usm.specializationId',
        )
        .leftJoin('centermaster', 'cm', 'cm.userId = um.id')
        .select([
          'um.id AS id',
          'um.firstName AS firstName',
          'um.lastName AS lastName',
          'um.phone AS phone',
          'um.email AS email',
          'um.roleId AS roleId',
          'rm.name AS roleName',
          'usm.specializationId AS specializationId',
          'usma.name AS specializationName',
          'cm.id AS centerId',
          'cm.name AS centerName',
        ])
        .where('rm.name = :roleName', { roleName: Role.CenterAdmin })
        .andWhere('um.id = :id', { id })
        .getRawMany();
      const resultMap = {};

      for (const item of centerAdmin) {
        if (!resultMap[item.id]) {
          resultMap[item.id] = {
            id: item.id,
            firstName: item.firstName,
            lastName: item.lastName,
            phone: item.phone,
            email: item.email,
            roleId: item.roleId,
            roleName: item.roleName,
            specialization: [],
            centerId: item.centerId,
            centerName: item.centerName,
          };
        }

        // Add specialization (avoid duplicates)
        if (item.specializationId && item.specializationName) {
          const exists = resultMap[item.id].specialization.some(
            (s) => s.specializationId === item.specializationId,
          );

          if (!exists) {
            resultMap[item.id].specialization.push({
              specializationId: item.specializationId,
              specializationName: item.specializationName,
            });
          }
        }
      }

      return Object.values(resultMap);
    } catch (err) {
      if (err.status) throw err;
      throw new HttpException(err.message || err, HttpStatus.BAD_REQUEST);
    }
  }

  async updateCenterAdmin(
    userId: string,
    uid: string,
    updateCenterAdminDto: UpdateCenterAdminDto,
  ) {
    const queryRunner = this.connection.createQueryRunner();
    await queryRunner.connect();
    await queryRunner.startTransaction();

    try {
      // 1. Find existing user
      const existingUser = await queryRunner.manager.findOne(UserMaster, {
        where: { id: userId },
        relations: ['role', 'userType', 'centerId'],
      });

      if (!existingUser) {
        throw new HttpException('Center Admin not found', HttpStatus.NOT_FOUND);
      }
      if (
        existingUser?.centerId &&
        updateCenterAdminDto.centerId != existingUser?.centerId?.id
      ) {
        throw new HttpException(
          'You, can not update this center admin. Please, contact to super admin',
          HttpStatus.NOT_FOUND,
        );
      }

      // 2. Email uniqueness check (exclude current user)
      if (updateCenterAdminDto.email) {
        const emailExists = await queryRunner.manager.findOne(UserMaster, {
          where: {
            email: updateCenterAdminDto.email,
            id: Not(userId),
          },
        });

        if (emailExists) {
          throw new HttpException(
            `${updateCenterAdminDto.email} already exists!`,
            HttpStatus.BAD_REQUEST,
          );
        }
      }

      // 3. Update role & userType if roleId changed
      if (updateCenterAdminDto.roleId) {
        const role = await queryRunner.manager.findOne(RoleMaster, {
          where: { id: updateCenterAdminDto.roleId },
          relations: ['userType'],
        });

        existingUser.role = { id: role.id } as any;
        existingUser.userType = { id: role.userType.id } as any;
      }

      // 4. Update basic user fields
      Object.assign(existingUser, {
        firstName: updateCenterAdminDto.firstName,
        lastName: updateCenterAdminDto.lastName,
        phone: updateCenterAdminDto.phone,
        email: updateCenterAdminDto.email,
        updatedBy: uid,
      });

      await queryRunner.manager.save(UserMaster, existingUser);

      // 5. Update specialization mapping
      await queryRunner.manager.update(
        UserSpecializationMapping,
        {
          user: { id: userId },
        },
        {
          specialization: { id: updateCenterAdminDto.specializationId }, // fields you want to update
        },
      );

      // 6. Update center mapping
      if (updateCenterAdminDto.centerId && +updateCenterAdminDto.centerId > 0) {
        const center = await queryRunner.manager.findOne(CenterMaster, {
          where: { id: updateCenterAdminDto.centerId },
          relations: ['user'],
        });

        if (!center) {
          throw new HttpException('Center not found', HttpStatus.BAD_REQUEST);
        }

        // Prevent mapping to another admin
        if (center.user && center.user.id !== userId) {
          throw new HttpException(
            'Center already mapped with another admin',
            HttpStatus.BAD_REQUEST,
          );
        }

        center.user = { id: userId } as any;
        center.updatedBy = { id: userId } as any;

        await queryRunner.manager.save(CenterMaster, center);
      }

      await queryRunner.commitTransaction();

      return {
        message: 'Center admin updated successfully',
      };
    } catch (err) {
      await queryRunner.rollbackTransaction();

      if (err.status) throw err;

      throw new HttpException(
        err.message || 'Something went wrong',
        HttpStatus.BAD_REQUEST,
      );
    } finally {
      await queryRunner.release();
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

  async centerAdminTrackingListWithPagination(
    page: number,
    limit: number,
    search?: string,
  ) {
    try {
      const offset = (page - 1) * limit;

      const query = this.centerMasterRepository
        .createQueryBuilder('cm')
        .leftJoin('usermaster', 'um', 'um.id = cm.userId')
        .leftJoin('userspecializationmapping', 'usm', 'usm.createdBy = um.id')
        .leftJoin('studentmaster', 'sm', 'sm.createdBy = cm.userId')
        .select([
          'cm.id AS centerId',
          'cm.name AS centerName',
          'um.id AS centerAdminId',
          "CONCAT(um.firstName, ' ', COALESCE(um.lastName, '')) AS centerAdmin",
          'COUNT(DISTINCT usm.id) AS staffCount',
          'COUNT(DISTINCT sm.id) AS studentCount',
        ])
        .where('cm.status = :status', { status: StatusType.Active })
        .groupBy('cm.id')
        .limit(limit)
        .offset(offset);

      if (search) {
        query.andWhere('cm.name LIKE :search', {
          search: `%${search}%`,
        });
      }

      const results = await query.getRawMany();

      const totalQuery = this.centerMasterRepository
        .createQueryBuilder('cm')
        .where('cm.status = :status', { status: StatusType.Active });

      if (search) {
        totalQuery.andWhere('cm.name LIKE :search', {
          search: `%${search}%`,
        });
      }

      const totalCount = await totalQuery.getCount();

      return {
        results,
        page,
        limit,
        totalCount,
      };
    } catch (err) {
      if (err.status) throw err;
      throw new HttpException(err.message || err, HttpStatus.BAD_REQUEST);
    }
  }

  async getStaffListByAdminId(
    page: number,
    limit: number,
    centerAdminId: number,
    search?: string,
  ) {
    try {
      const skip = (page - 1) * limit;

      const center = await this.centerMasterRepository
        .createQueryBuilder('cm')
        .select(['cm.id AS id', 'cm.name AS name'])
        .where('cm.userId = :centerAdminId', { centerAdminId })
        .getRawOne();

      const qb = this.userMasterRepository
        .createQueryBuilder('u')
        .leftJoin('rolemaster', 'r', 'r.id = u.roleId')
        .leftJoin('userspecializationmapping', 'usm', 'usm.userId = u.id')
        .leftJoin(
          'specializationmaster',
          'spec',
          'spec.id = usm.specializationId',
        )
        .leftJoin('educatormaster', 'edu', 'edu.userId = u.id')
        .leftJoin('slotbookingmaster', 'sb', 'sb.userId = u.id')
        .where('u.roleId NOT IN (:...excludedRoles)', {
          excludedRoles: [1],
        })
        .andWhere('edu.createdBy = :centerAdminId', { centerAdminId });

      qb.select([
        'u.id AS id',
        'edu.name AS name',
        'edu.status AS status',
        'spec.id AS specializationId',
        'spec.name AS specializationName',
        'COUNT(DISTINCT sb.studentId) AS assignedStudents',
      ])
        .groupBy('u.id')
        .orderBy('u.createdAt', 'ASC')
        .offset(skip)
        .limit(limit);

      if (search) {
        qb.andWhere('edu.name LIKE :search', {
          search: `%${search}%`,
        });
      }

      const data = await qb.getRawMany();

      const totalQuery = await this.userMasterRepository
        .createQueryBuilder('u')
        .leftJoin('educatormaster', 'edu', 'edu.userId = u.id')
        .where('u.roleId NOT IN (:...excludedRoles)', {
          excludedRoles: [1],
        })
        .andWhere('u.status IN (0,1)')
        .andWhere('edu.createdBy = :centerAdminId', { centerAdminId });

      if (search) {
        totalQuery.andWhere('edu.name LIKE :search', {
          search: `%${search}%`,
        });
      }

      const total = await totalQuery.getCount();

      return {
        centerId: Number(center.id),
        centerName: center.name,
        total,
        page,
        limit,
        data: data.map((row) => ({
          id: row.id,
          name: `${row.name}`,
          specializationId: Number(row.specializationId),
          specialization: row.specializationName,
          assignedStudents: Number(row.assignedStudents),
          status: row.status,
        })),
      };
    } catch (error) {
      throw new HttpException(
        'Failed to fetch staff list',
        HttpStatus.BAD_REQUEST,
      );
    }
  }

  async getStudentsByStaffId(
    staffId: number,
    page: number,
    limit: number,
    status?: number,
    search?: string,
  ) {
    try {
      const offset = (page - 1) * limit;

      const staff = await this.userMasterRepository
        .createQueryBuilder('um')
        .leftJoin('educatormaster', 'edu', 'edu.userId = um.id')
        .leftJoin('userspecializationmapping', 'usm', 'usm.userId = um.id')
        .leftJoin(
          'specializationmaster',
          'spec',
          'spec.id = usm.specializationId',
        )
        .select([
          'um.id AS staffId',
          'edu.name AS staffName',
          'spec.id AS specializationId',
          'spec.name AS specializationName',
        ])
        .where('um.id = :staffId', { staffId })
        .getRawOne();

      const qb = this.slotBookingRepository
        .createQueryBuilder('sbm')
        .innerJoin('studentmaster', 'sm', 'sbm.studentId = sm.id')
        .leftJoin('slottimemaster', 'stm', 'sbm.slotId = stm.id')
        .select([
          'sm.id AS studentId',
          'sm.name AS studentName',
          'sm.gender AS gender',
          'TIMESTAMPDIFF(YEAR, sm.dob, CURDATE()) AS age',
          'stm.startTime AS startTime',
          'stm.endTime AS endTime',
          'sbm.bookingDate AS bookingDate',
          'sbm.status AS status',
        ])
        .where('sbm.userId = :staffId', { staffId })
        .andWhere('sbm.sessionType = :sessionType', { sessionType: 1 });

      if (status) {
        qb.andWhere('sbm.status = :status', { status });
      }

      if (search) {
        qb.andWhere('sm.name LIKE :search', {
          search: `%${search}%`,
        });
      }

      qb.offset(offset).limit(limit);

      const data = await qb.getRawMany();

      const totalQuery = this.slotBookingRepository
        .createQueryBuilder('sbm')
        .innerJoin('studentmaster', 'sm', 'sbm.studentId = sm.id')
        .where('sbm.userId = :staffId', { staffId })
        .andWhere('sbm.sessionType = :sessionType', { sessionType: 1 });

      if (status) {
        totalQuery.andWhere('sbm.status = :status', { status });
      }

      if (search) {
        totalQuery.andWhere('sm.name LIKE :search', {
          search: `%${search}%`,
        });
      }

      const total = await totalQuery.getCount();

      return {
        staffId: Number(staff.staffId),
        staffName: staff.staffName,
        specializationId: Number(staff.specializationId),
        specializationName: staff.specializationName,
        page,
        limit,
        total,
        data,
      };
    } catch (error) {
      throw new HttpException(
        'Failed to fetch students',
        HttpStatus.BAD_REQUEST,
      );
    }
  }
}
