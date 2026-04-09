import {
  BadRequestException,
  HttpException,
  HttpStatus,
  Injectable,
  InternalServerErrorException,
  NotFoundException,
  UnauthorizedException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { UserMaster, UserSpecializationMapping } from './entities/user.entity';
import { DataSource, In, Repository } from 'typeorm';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { UserTypeMaster } from '../user-type/entities/user-type.entity';
import {
  RoleMaster,
  SpecializationMaster,
} from '../roles/entities/role.entity';
import { CommunicationType } from 'src/utils/enums';
import * as nodemailer from 'nodemailer';
import { CenterMaster } from '../center/entities/center.entity';
import { ChangePasswordDto } from './dto/change-password.dto';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(UserMaster)
    private readonly userRepository: Repository<UserMaster>,
    private readonly jwtService: JwtService,
    @InjectRepository(UserTypeMaster)
    private readonly userTypeMasterRepository: Repository<UserTypeMaster>,
    @InjectRepository(RoleMaster)
    private readonly roleMasterRepository: Repository<RoleMaster>,
    @InjectRepository(CenterMaster)
    private readonly centerMasterRepository: Repository<CenterMaster>,
    @InjectRepository(SpecializationMaster)
    private readonly specializationMasterRepository: Repository<SpecializationMaster>,
  ) {}

  async loginB(email: string, password: string) {
    try {
      const user: any = await this.userRepository
        .createQueryBuilder('user')
        .innerJoinAndSelect('user.userType', 'utm')
        .innerJoinAndSelect('user.role', 'rm')
        .leftJoinAndSelect('user.userSpecializations', 'usm')
        .leftJoinAndSelect('usm.specialization', 's')
        .where('user.email = :email', { email })
        .getOne();
      if (!user) {
        throw new HttpException('User Not Found', HttpStatus.NOT_FOUND);
      }

      if (user.status !== 1 && user.status !== 3) {
        throw new HttpException('Inactive user', HttpStatus.UNAUTHORIZED);
      }
      if (!user.password) {
        throw new HttpException('Password not set', HttpStatus.UNAUTHORIZED);
      }

      const passwordStatus = await bcrypt.compare(password, user.password);
      if (!passwordStatus) {
        throw new HttpException('Invalid Credentials', HttpStatus.UNAUTHORIZED);
      }
      const assignedMenus = await this.userRepository.query(
        `SELECT rmm.roleId, rmm.menuId, mm.name menuName, mm.parentId,
          mm.menuLink,mm.priority FROM rolemenumapping rmm
          INNER JOIN menumaster mm ON mm.id = rmm.menuId
          WHERE rmm.roleId = ? ORDER BY mm.priority, rmm.menuId ASC ; `,
        [user.role.id],
      );
      delete user.password;
      user.assignedMenus = assignedMenus ?? [];
      let adminData;
      if (user?.userType.name == 'Admin') {
        adminData = await this.centerMasterRepository.find({
          where: { user: { id: user?.id } },
        });
        user.adminData = adminData;
      }
      const token = this.jwtService.sign({
        userId: user.id,
        email: user.email,
        roleId: user.role.id,
        userTypeId: user.userType.id,
      });
      console.log(user);
      return {
        token: token,
        Message: 'Login Successfully',
        data: user,
      };
    } catch (err) {
      if (err.status) {
        throw err;
      }
      throw new HttpException(err, HttpStatus.BAD_REQUEST);
    }
  }

  async loginrahul(
    email: string,
    password: string,
    specializationId: string = '0',
  ) {
    try {
      const user: any = await this.userRepository
        .createQueryBuilder('user')
        .innerJoinAndSelect('user.userType', 'utm')
        .innerJoinAndSelect('user.role', 'rm')
        .leftJoinAndSelect('user.userSpecializations', 'usm')
        .leftJoinAndSelect('usm.specialization', 's')
        .leftJoinAndSelect('user.EducatorMaster', 'em')
        .where('user.email = :email', { email })
        .getOne();
      if (!user) {
        throw new HttpException('User Not Found', HttpStatus.NOT_FOUND);
      }
      if (user.status !== 1 && user.status !== 3) {
        throw new HttpException('Inactive user', HttpStatus.UNAUTHORIZED);
      }
      if (!user.password) {
        throw new HttpException('Password not set', HttpStatus.UNAUTHORIZED);
      }

      const passwordStatus = await bcrypt.compare(password, user.password);
      if (!passwordStatus) {
        throw new HttpException('Invalid Credentials', HttpStatus.UNAUTHORIZED);
      }

      let userSpecializationId: number;
      let specializationList: any[] = [];
      console.log('user.userSpecializations', user.userSpecializations);
      if (user.userSpecializations.length > 0) {
        userSpecializationId = +user.userSpecializations[0].specialization.id;
        user.userSpecializations = user.userSpecializations[0].specialization;
      }

      let askSpecialization = 0;

      if (user.isAdmin == 1 || +user.role.id == 2) {
        askSpecialization = 1;

        if (+specializationId > 0) {
          askSpecialization = 0;

          userSpecializationId = +specializationId;

          const specializationData =
            await this.specializationMasterRepository.findOne({
              where: { id: userSpecializationId.toString() },
            });

          user.userSpecializations = specializationData;

          if (userSpecializationId == 7) {
            const roleData = await this.roleMasterRepository.findOne({
              where: { id: '2' },
            });

            user.role = roleData;
          } else {
            const roleData = await this.roleMasterRepository.findOne({
              where: { id: '3' },
            });

            user.role = roleData;
          }
        } else {
          let specializationIdData: any = [];

          specializationIdData.push(7);
          specializationIdData.push(userSpecializationId);

          const specializationData =
            await this.specializationMasterRepository.find({
              where: { id: In(specializationIdData) },
            });

          user.userSpecializations = specializationData;
        }
      }

      user.askSpecialization = askSpecialization;

      const assignedMenus = await this.userRepository.query(
        `SELECT rmm.roleId, rmm.menuId, mm.name menuName, mm.parentId,
          mm.menuLink,mm.priority FROM rolemenumapping rmm
          INNER JOIN menumaster mm ON mm.id = rmm.menuId
          WHERE rmm.specializationId = ? ORDER BY mm.priority, rmm.menuId ASC ; `,
        [userSpecializationId],
      );
      delete user.password;
      user.assignedMenus = assignedMenus ?? [];
      let adminData;
      if (user?.role.id == '2') {
        adminData = await this.centerMasterRepository.find({
          where: { user: { id: user?.id } },
        });
        user.adminData = adminData;
      }
      const token = this.jwtService.sign({
        userId: user.id,
        email: user.email,
        roleId: user.role.id,
        specializationId:
          user.userSpecializations.id ?? user.userSpecializations[0].id,
        userTypeId: user.userType.id,
      });
      return {
        token: token,
        Message: 'Login Successfully',
        data: user,
      };
    } catch (err) {
      if (err.status) {
        throw err;
      }
      throw new HttpException(err, HttpStatus.BAD_REQUEST);
    }
  }
  // Multiple specialization login will be implemented in future as per requirement. Current login will work as it is for all users including admin and center admin.
  async login(email: string, password: string, specializationId: string = '0') {
    try {
      const user: any = await this.userRepository
        .createQueryBuilder('user')
        .innerJoinAndSelect('user.userType', 'utm')
        .innerJoinAndSelect('user.role', 'rm')
        .leftJoinAndSelect('user.userSpecializations', 'usm')
        .leftJoinAndSelect('usm.specialization', 's')
        .leftJoinAndSelect('user.EducatorMaster', 'em')
        .where('user.email = :email', { email })
        .getOne();

      if (!user) {
        throw new HttpException('User Not Found', HttpStatus.NOT_FOUND);
      }

      if (user.status !== 1 && user.status !== 3) {
        throw new HttpException('Inactive user', HttpStatus.UNAUTHORIZED);
      }

      if (!user.password) {
        throw new HttpException('Password not set', HttpStatus.UNAUTHORIZED);
      }

      const passwordStatus = await bcrypt.compare(password, user.password);

      if (!passwordStatus) {
        throw new HttpException('Invalid Credentials', HttpStatus.UNAUTHORIZED);
      }

      // ============================================
      // 1. Build specialization list
      // ============================================
      let specializationList: any[] = [];
      let userSpecializationId: number = 0;

      if (user.userSpecializations?.length > 0) {
        specializationList = user.userSpecializations
          .map((item) => item.specialization)
          .filter(
            (item, index, self) =>
              item && index === self.findIndex((s) => s.id === item.id),
          );
      }

      // If admin/center admin and specialization 7 not present, add it manually
      if (
        (user.isAdmin == 1 || +user.role.id == 2) &&
        !specializationList.find((item) => Number(item.id) === 7)
      ) {
        const centerAdminSpecialization =
          await this.specializationMasterRepository.findOne({
            where: { id: '7' },
          });

        if (centerAdminSpecialization) {
          specializationList.push(centerAdminSpecialization);
        }
      }

      // If still no specialization and user is admin, force 7
      if (
        specializationList.length === 0 &&
        (user.isAdmin == 1 || +user.role.id == 2)
      ) {
        const centerAdminSpecialization =
          await this.specializationMasterRepository.findOne({
            where: { id: '7' },
          });

        specializationList = centerAdminSpecialization
          ? [centerAdminSpecialization]
          : [];
      }

      // ============================================
      // 2. Decide selected specialization + askSpecialization
      // ============================================
      let askSpecialization = 0;

      if (+specializationId > 0) {
        // specialization selected from frontend
        userSpecializationId = +specializationId;
        askSpecialization = 0;

        // show only selected specialization in response
        const selectedSpecialization = specializationList.find(
          (item) => Number(item.id) === userSpecializationId,
        );

        user.userSpecializations = selectedSpecialization
          ? [selectedSpecialization]
          : [];
      } else {
        // no specialization selected from frontend

        if (specializationList.length === 1) {
          // only one specialization -> direct login
          userSpecializationId = Number(specializationList[0].id);
          askSpecialization = 0;

          user.userSpecializations = specializationList;
        } else if (specializationList.length > 1) {
          // multiple specializations -> ask user
          userSpecializationId = 0;
          askSpecialization = 1;

          user.userSpecializations = specializationList;
        } else if (user.isAdmin == 1 || +user.role.id == 2) {
          // admin only -> default center admin
          userSpecializationId = 7;
          askSpecialization = 0;

          user.userSpecializations = specializationList;
        } else {
          user.userSpecializations = [];
        }
      }

      // ============================================
      // 3. Set role based on selected specialization
      // ============================================
      if (userSpecializationId == 7) {
        const roleData = await this.roleMasterRepository.findOne({
          where: { id: '2' },
        });

        if (roleData) {
          user.role = roleData;
        }
      } else if (userSpecializationId > 0) {
        const roleData = await this.roleMasterRepository.findOne({
          where: { id: '3' },
        });

        if (roleData) {
          user.role = roleData;
        }
      }

      user.askSpecialization = askSpecialization;

      // ============================================
      // 4. Fetch menus only if specialization selected
      // ============================================
      const assignedMenus =
        userSpecializationId > 0
          ? await this.userRepository.query(
              `SELECT rmm.roleId, rmm.menuId, mm.name menuName, mm.parentId,
                    mm.menuLink, mm.priority
             FROM rolemenumapping rmm
             INNER JOIN menumaster mm ON mm.id = rmm.menuId
             WHERE rmm.specializationId = ?
             ORDER BY mm.priority, rmm.menuId ASC;`,
              [userSpecializationId],
            )
          : [];

      delete user.password;
      user.assignedMenus = assignedMenus ?? [];

      // ============================================
      // 5. Fetch admin center data if current role is center admin
      // ============================================
      let adminData;
      if (user?.role?.id == '2') {
        adminData = await this.centerMasterRepository.find({
          where: { user: { id: user?.id } },
        });

        user.adminData = adminData;
      }

      // ============================================
      // 6. Generate token
      // ============================================
      const token = this.jwtService.sign({
        userId: user.id,
        email: user.email,
        roleId: user.role.id,
        specializationId: Number(userSpecializationId || 0),
        userTypeId: user.userType.id,
      });

      return {
        token: token,
        Message: 'Login Successfully',
        data: user,
      };
    } catch (err) {
      if (err.status) {
        throw err;
      }
      throw new HttpException(err, HttpStatus.BAD_REQUEST);
    }
  }
  async validate(email: string) {
    try {
      const users = await this.userRepository
        .createQueryBuilder('u')
        .leftJoin('u.specialization', 's')
        .leftJoin('educatormaster', 'e', 'e.userId = u.id')
        .select([
          'u.id as id',
          'u.email as email',
          's.id as specializationId',
          's.name as specializationName',
        ])
        .addSelect(
          "COALESCE(e.name, CONCAT(u.firstName,' ',u.lastName))",
          'name',
        )
        .where('u.email = :email', { email })
        .getRawMany();
      if (!users.length) {
        throw new HttpException('Email not found', HttpStatus.NOT_FOUND);
      }
      return users;
    } catch (err) {
      if (err.status) {
        throw err;
      }
      throw new HttpException(err, HttpStatus.BAD_REQUEST);
    }
  }

  //Reset Link
  async sendResetLink(email: string) {
    try {
      const user = await this.userRepository.findOne({
        where: { email: email },
      });

      if (!user) {
        throw new NotFoundException('Email not found');
      }
      const jwtExpireForget = process.env.JWT_EXPIRE_FORGET; // "15m"

      const token = this.jwtService.sign(
        { userId: user.id },
        { expiresIn: parseInt(process.env.JWT_EXPIRE_FORGET) },
      );
      const resetLink = `${process.env.RESET_PASSWORD_BASE_URL}?token=${token}`;

      const expiryMinutes = parseInt(jwtExpireForget, 10); // 15

      const finalHtml = `
                <!DOCTYPE html>
                <html>
                <head>
                <meta charset="UTF-8">
                <title>Password Reset</title>
                </head>

                <body style="font-family: Arial, sans-serif; background:#f4f6f8; padding:20px;">

                <table width="100%" cellpadding="0" cellspacing="0"
                style="max-width:600px; margin:auto; background:#ffffff; border-radius:8px; padding:30px;">

                <tr>
                <td style="text-align:center;">
                <h2 style="color:#333;">Password Reset Request</h2>
                </td>
                </tr>

                <tr>
                <td style="color:#555; font-size:15px; line-height:1.6;">
                <p>Dear User,</p>

                <p>We received a request to reset your password for your account.</p>

                <p>Please click the button below to reset your password:</p>

                <p style="text-align:center; margin:30px 0;">
                <a href="${resetLink}" 
                style="background:#2563eb; color:#ffffff; padding:12px 25px; text-decoration:none; border-radius:5px; font-weight:bold;">
                Reset Password
                </a>
                </p>

                <p>This link will expire in <b>${expiryMinutes / 60} minutes</b> for security reasons.</p>

                <p>If you did not request a password reset, please ignore this email.</p>

                <p>Thank you,<br><b>Support Team</b></p>

                </td>
                </tr>

                </table>

                </body>
                </html>
                `;
      const emailResponse = await this.singleEmail(
        finalHtml,
        'Reset Password Request', //Subject of Email;
        email,
      );

      return 'Password reset link sent to your email.';
    } catch (err) {
      if (err.status) {
        throw err;
      }
      throw new HttpException(err, HttpStatus.BAD_REQUEST);
    }
  }

  async updatePassword(
    userId: string,
    newPassword: string,
    oldPassword: string,
  ) {
    try {
      const user = await this.userRepository.findOne({ where: { id: userId } });
      if (!user) {
        throw new NotFoundException('User not found');
      }

      if (!oldPassword) {
        throw new HttpException(
          'Old Password is mandatory',
          HttpStatus.BAD_REQUEST,
        );
      }

      const hashedPassword = await bcrypt.hash(newPassword, 10);

      const passwordStatus = await bcrypt.compare(oldPassword, user.password);
      if (!passwordStatus) {
        throw new HttpException('Invalid Credentials', HttpStatus.UNAUTHORIZED);
      }

      if (oldPassword == newPassword) {
        throw new HttpException(
          'New and Old Password cannot be same!',
          HttpStatus.BAD_REQUEST,
        );
      }

      user.password = hashedPassword;
      await this.userRepository.save(user);

      return 'Password updated successfully';
    } catch (err) {
      if (err.status) {
        throw err;
      }
      throw new HttpException(err, HttpStatus.BAD_REQUEST);
    }
  }

  async singleEmail(template: any, subject: any, email: string) {
    try {
      const info = await this.transporter.sendMail({
        from: 'COE <tech.rupantar@aurosociety.org>',
        to: email,
        subject: subject,
        html: template,
      });

      return {
        success: true,
        message: `Email sent successfully to ${email}. Message ID: ${info.messageId}`,
      };
    } catch (error) {
      return {
        success: false,
        message: `Failed to send email to ${email}. Error: ${error.message}`,
        error: error?.response || '', // more error detail
      };
    }
  }

  private transporter = nodemailer.createTransport({
    host: 'smtp.gmail.com', // e.g., smtp.gmail.com
    port: 587,
    secure: false, // true for 465, false for other ports
    auth: {
      user: process.env.EMAIL_USER, // your email
      pass: process.env.EMAIL_PASSWORD, // your email password or app password
    },
  });

  async changePassword(userId: number, dto: ChangePasswordDto) {
    try {
      const { oldPassword, newPassword, confirmPassword } = dto;

      const user = await this.userRepository
        .createQueryBuilder('user')
        .addSelect('user.password')
        .where('user.id = :userId', { userId })
        .getOne();

      if (!user) {
        throw new NotFoundException('User not found');
      }

      // confirm password check
      if (newPassword !== confirmPassword) {
        throw new BadRequestException(
          'New password and confirm password do not match',
        );
      }

      // old password check
      const isOldPasswordValid = await bcrypt.compare(
        oldPassword,
        user.password,
      );

      if (!isOldPasswordValid) {
        throw new UnauthorizedException('Old password is incorrect');
      }

      // same password check
      const isSamePassword = await bcrypt.compare(newPassword, user.password);

      if (isSamePassword) {
        throw new BadRequestException(
          'New password cannot be same as old password',
        );
      }

      // hash password
      const hashedPassword = await bcrypt.hash(newPassword, 10);

      await this.userRepository.update(userId, {
        password: hashedPassword,
      });

      return {
        success: true,
        message: 'Password updated successfully',
      };
    } catch (error) {
      if (
        error instanceof BadRequestException ||
        error instanceof UnauthorizedException ||
        error instanceof NotFoundException
      ) {
        throw error;
      }

      console.error('Change Password Error:', error);

      throw new InternalServerErrorException(
        'Something went wrong while updating password',
      );
    }
  }
}
