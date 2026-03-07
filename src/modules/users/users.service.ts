import {
  BadRequestException,
  HttpException,
  HttpStatus,
  Injectable,
  InternalServerErrorException,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { UserMaster } from './entities/user.entity';
import { DataSource, Repository } from 'typeorm';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { UserTypeMaster } from '../user-type/entities/user-type.entity';
import { RoleMaster } from '../roles/entities/role.entity';
import { CommunicationType } from 'src/utils/enums';
import * as nodemailer from 'nodemailer';
import { CenterMaster } from '../center/entities/center.entity';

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
  ) {}

  async login(email: string, password: string, specializationId = null) {
    try {
      const user: any = await this.userRepository
        .createQueryBuilder('user')
        .innerJoinAndSelect('user.userType', 'utm')
        .innerJoinAndSelect('user.role', 'rm')
        .leftJoinAndSelect('user.specialization', 'sp')
        .where('user.email = :email', { email })
        .andWhere(
          specializationId
            ? 'user.specializationId = :specializationId'
            : 'user.specializationId IS NULL',
          { specializationId },
        )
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
        specializationId: user?.specialization?.id ?? null,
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
        .leftJoin('educatorMaster', 'e', 'e.userId = u.id')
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
}
