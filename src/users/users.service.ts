import {
  BadRequestException,
  HttpException,
  HttpService,
  HttpStatus,
  Injectable,
  InternalServerErrorException,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { UserMaster } from './entities/user.entity';
import { Repository } from 'typeorm';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { CreateUserDto } from './dto/create-user.dto';
import { UserTypeMaster } from '../user-type/entities/user-type.entity';
import { RoleMaster } from '../roles/entities/role.entity';
import { CommunicationTemplateMaster } from './entities/communication-template-master.entity';
import { UserSubjectMapping } from '../teacher/entities/userSubjectGradeMapping.entity';
import { UserRegionSchoolMapping } from './entities/user-region-school-mapping.entity';
import { UserProjectMapping } from '../teacher/entities/userProjectMapping.entity';
import {
  CommunicationName,
  CommunicationType,
  Status,
  StatusType,
} from 'src/utils/enums';
import * as nodemailer from 'nodemailer';
import { decrypt, encrypt } from 'src/utils/encryption';
import { Reviewer } from '../reviewer/entities/reviewer.entity';
import { calculateOffset } from 'src/utils/utils';
import { GradeMaster } from '../teacher/entities/grademaster.entity';
import { ProjectMaster } from '../roles/entities/projectMaster.entity';
import * as crypto from 'crypto';
import * as jwt from 'jsonwebtoken';
import { RegionMaster } from '../teacher/entities/regionmaster.entity';
import { firstValueFrom } from 'rxjs';
import { StatusDto } from '../roles/dto/status-update-role.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { SubjectMaster } from '../roles/entities/subjectMaster.entity';
import { EmailNotificationService } from 'src/modules/email-notification/email-notification.service';
import { TeacherQualification } from '../teacher/entities/teacherqualification.entity';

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
    @InjectRepository(UserSubjectMapping)
    private readonly userSubjectMappingRepository: Repository<UserSubjectMapping>,
    @InjectRepository(UserRegionSchoolMapping)
    private readonly userRegionSchoolMappingRepository: Repository<UserRegionSchoolMapping>,
    @InjectRepository(UserProjectMapping)
    private readonly userProjectMappingRepository: Repository<UserProjectMapping>,
    @InjectRepository(CommunicationTemplateMaster)
    private readonly communicationTemplateMasterRepository: Repository<CommunicationTemplateMaster>,
    @InjectRepository(GradeMaster)
    private readonly gradeMasterRepository: Repository<GradeMaster>,
    @InjectRepository(ProjectMaster)
    private readonly projectMasterRepository: Repository<ProjectMaster>,
    @InjectRepository(RegionMaster)
    private readonly regionMasterRepository: Repository<RegionMaster>,
    private readonly httpService: HttpService,
    private emailNotificationService: EmailNotificationService,
    @InjectRepository(TeacherQualification)
    private readonly qualificationMasterRepository: Repository<TeacherQualification>,
  ) {}

  async login(email: string, password: string) {
    try {
      const user = await this.userRepository
        .createQueryBuilder('user')
        .innerJoinAndSelect('user.userType', 'utm')
        .innerJoinAndSelect('user.role', 'rm')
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
          mm.menuLink,mm.menuIcon,mm.priority FROM rolemenumapping rmm
          INNER JOIN menumaster mm ON mm.id = rmm.menuId
          WHERE rmm.roleId = ? ORDER BY mm.priority, rmm.menuId ASC ; `,
        [user.role.id],
      );
      let loginResponse: any = await this.loginResponse(user);
      loginResponse.menus = assignedMenus;
      return loginResponse;
    } catch (err) {
      if (err.status) {
        throw err;
      }
      throw new HttpException(err, HttpStatus.BAD_REQUEST);
    }
  }

  async loginResponse(user: any) {
    try {
      let userData;
      if (
        user.userType.name == 'Super Admin' ||
        user.userType.name == 'Admin' ||
        user.userType.name == 'Allocator' ||
        user.userType.name == 'KV Head'
      ) {
        userData = await this.superAdminAdminAllocatorDetailsLogin(user.id);
      }
      if (user.userType.name == 'Teacher') {
        userData = await this.teacherDetailsLogin(user.id);
      }
      if (user.userType.name == 'Reviewer') {
        userData = await this.reviewerDetailsLogin(user.id);
      }
      if (
        user.userType.name == 'RO Officer' ||
        user.userType.name == 'Principal'
      ) {
        userData = await this.principalROOfficerDetailsLogin(user.id);
      }
      const timestamp = Date.now().toString(); // millisecond precision
      const randomBytes = crypto.randomBytes(16).toString('hex'); // 32-char random string
      const data = `${user.id}-${timestamp}-${randomBytes}`;
      // Hash it to ensure fixed length and uniqueness
      const hash = crypto.createHash('sha256').update(data).digest('hex');
      userData.loginKey = hash;

      delete userData.password;
      const token = this.jwtService.sign(userData);
      const refreshToken = this.jwtService.sign(userData, {
        expiresIn: process.env['JWT_REFRESH_EXPIRESIN'],
      });

      // Update the user's token in the database
      await this.userRepository.update(
        { id: userData.userId },
        { token: token },
      );
      return {
        token: token,
        refreshToken: refreshToken,
        Message: 'Login Successfully',
        data: userData,
      };
    } catch (err) {
      if (err.status) {
        throw err;
      }
      throw new HttpException(err, HttpStatus.BAD_REQUEST);
    }
  }

  async superAdminAdminAllocatorDetailsLogin(userId: string) {
    try {
      const user = await this.userRepository.query(
        ` SELECT  user.id AS userId,user.userTypeId, user.fullName,user.status, user.email, user.phone, user.password,  rm.id AS roleId, rm.name AS roleName FROM usermaster user
        INNER JOIN rolemaster rm ON rm.id = user.roleId
         WHERE user.id = ? `,
        [userId],
      );
      return user[0];
    } catch (err) {
      throw new HttpException(err, HttpStatus.BAD_REQUEST);
    }
  }

  async teacherDetailsLogin(id: string) {
    try {
      const user = await this.userRepository.query(
        ` SELECT 
              um.id AS userId,
              um.email,um.password,um.status,
              rm.id AS roleId,
              rm.name AS roleName,
              um.fullName,sm.id AS subjectId, sm.name AS subjectName,um.userTypeId,tm.id teacherId,
            usgm.gradeId AS gradename,usgm.subjectId,sm.name AS subjectName, upm.projectId, pm.name AS projectName
            FROM usermaster um 
            INNER JOIN rolemaster rm ON rm.id = um.roleId
            INNER JOIN teachermaster tm ON tm.userId = um.id
            INNER JOIN usersubjectgrademapping usgm ON usgm.userId = um.id
            INNER JOIN subjectmaster sm ON sm.id = usgm.subjectId
            INNER JOIN userprojectmapping upm ON upm.userId = um.id
            INNER JOIN projectmaster pm ON pm.id = upm.projectId
            WHERE um.id = ?
            GROUP BY upm.projectId, usgm.subjectId`,
        [id],
      );
      // Extract common user data from the first item
      const {
        userId,
        email,
        password,
        roleId,
        roleName,
        fullName,
        status,
        userTypeId,
        teacherId,
      } = user[0];

      const result = {
        userId,
        userTypeId,
        teacherId,
        email,
        password,
        roleId,
        roleName,
        fullName,
        status,
        project: [],
        gradeSubject: [],
      };
      // Using Sets to ensure unique values
      const projectSet = new Set();
      const gradeSubjectSet = new Set();

      user.forEach(
        ({ projectId, projectName, gradename, subjectId, subjectName }) => {
          // Add unique projects
          const projectKey = `${projectId}-${projectName}`;
          if (!projectSet.has(projectKey)) {
            result.project.push({ projectId: String(projectId), projectName });
            projectSet.add(projectKey);
          }

          // Add unique gradeSubject
          const subjectKey = `${gradename}-${subjectId}-${subjectName}`;
          if (!gradeSubjectSet.has(subjectKey)) {
            result.gradeSubject.push({
              grade: String(gradename),
              subjectId: String(subjectId),
              subjectName,
            });
            gradeSubjectSet.add(subjectKey);
          }
        },
      );
      return result;
    } catch (err) {
      throw new HttpException(err, HttpStatus.BAD_REQUEST);
    }
  }

  async reviewerDetailsLogin(userId: string) {
    try {
      const user = await this.userRepository.query(
        ` SELECT  user.id AS userId, user.fullName, user.email, user.phone,user.status,user.userTypeId,
          user.password,  rm.id AS roleId, rm.name AS roleName , usgm.subjectId, sm.name AS subjectName, upm.projectId, pm.name
          FROM usermaster USER
          INNER JOIN rolemaster rm ON rm.id = user.roleId
          LEFT JOIN usersubjectgrademapping usgm ON usgm.userId = USER.id
          LEFT JOIN subjectmaster sm ON sm.id = usgm.subjectId
           LEFT JOIN userprojectmapping upm ON upm.userId = USER.id
          LEFT JOIN projectmaster pm ON pm.id = upm.projectId
          WHERE USER.id = ? ; `,
        [userId],
      );
      // Use the first object as the base
      const base = { ...user[0] };

      // Build a unique project array
      const uniqueProjectsMap = new Map();

      user.forEach((item) => {
        const key = `${item.projectId}-${item.name}`;
        if (!uniqueProjectsMap.has(key)) {
          uniqueProjectsMap.set(key, {
            projectId: item.projectId,
            name: item.name,
          });
        }
      });
      // Create the final result object
      const response = {
        userId: base.userId,
        fullName: base.fullName,
        email: base.email,
        phone: base.phone,
        status: base.status,
        userTypeId: base.userTypeId,
        roleId: base.roleId,
        roleName: base.roleName,
        subjectId: base.subjectId,
        subjectName: base.subjectName,
        project: Array.from(uniqueProjectsMap.values()),
      };

      return response;
    } catch (err) {
      throw new HttpException(err, HttpStatus.BAD_REQUEST);
    }
  }

  async principalROOfficerDetailsLogin(userId: string) {
    try {
      const user = await this.userRepository.query(
        `    SELECT user.id AS userId, user.fullName, user.email, user.phone,user.status,user.userTypeId,
          user.password, rm.id AS roleId, rm.name AS roleName,
			  ursm.regionId,rgm.name, ursm.udiseCode,ursm.schoolId,ursm.school
          FROM usermaster user
          INNER JOIN rolemaster rm ON rm.id = user.roleId
          INNER JOIN userregionschoolmapping ursm ON ursm.userId = user.id
          INNER JOIN regionmaster rgm ON rgm.id = ursm.regionId
          WHERE USER.id = ? ; `,
        [userId],
      );
      return user[0];
    } catch (err) {
      throw new HttpException(err, HttpStatus.BAD_REQUEST);
    }
  }
  async refreshToken(tokenDetails: any) {
    try {
      const user = await this.userRepository
        .createQueryBuilder('user')
        .innerJoinAndSelect('user.userType', 'utm')
        .where('user.id = :userId', { userId: tokenDetails.userId })
        .getOne();

      if (!user) {
        throw new HttpException('User Not Found', HttpStatus.NOT_FOUND);
      }
      let decodedAccessToken: any = jwt.verify(
        user.token,
        process.env['JWT_SECRETKEY'],
      );

      if (decodedAccessToken.loginKey != tokenDetails.loginKey) {
        throw new HttpException(
          'invalid refresh token',
          HttpStatus.UNAUTHORIZED,
        );
      }
      return this.loginResponse(user);
    } catch (err) {
      if (err.status) {
        throw err;
      }
      throw new HttpException(err, HttpStatus.BAD_REQUEST);
    }
  }

  async createUser(dto: CreateUserDto, tokenDetails: any) {
    const existingUser = await this.userRepository.findOne({
      where: { email: dto.email },
    });

    if (existingUser) {
      throw new BadRequestException('User with this email already exists.');
    }

    const generatedPassword = this.generatePassword();

    const password = await bcrypt.hash(generatedPassword, 10);

    const user = this.buildUserEntity(dto, tokenDetails, password);

    let template: any = await this.getTemplate(
      dto.userTypeId,
      CommunicationType.EMAIL,
      CommunicationName.SIGN_UP,
    );

    const finalHtml = this.dynamictemplate(template.templateText, [
      { key: '{{name}}', value: dto.name },
      { key: '{{userId}}', value: decrypt(dto.email) },
      { key: '{{password}}', value: generatedPassword },
      { key: '{{loginURL}}', value: process.env.LOGIN_URL },
      { key: '{{supportEmail}}', value: process.env.SUPPORT_EMAIL },
    ]);

    let userData;

    const existingUserType = await this.userTypeMasterRepository.findOne({
      where: { id: Number(dto.userTypeId) },
    });
    if (!existingUserType) {
      throw new HttpException('No Role Found', HttpStatus.NOT_FOUND);
    }

    switch (existingUserType.name) {
      case 'KV Head':
      case 'Admin':
      case 'Allocator':
        userData = await this.userRepository.save(user);
        break;

      case 'Teacher':
        userData = await this.userRepository.save(user);

        break;

      case 'Reviewer': {
        const existingRole = await this.roleMasterRepository.findOne({
          where: { id: Number(dto.roleId) },
        });

        if (!existingRole) {
          throw new BadRequestException('Invalid role ID');
        }

        if (!dto.subjectId) {
          throw new BadRequestException('Subject is mandatory for Reviewer');
        }

        // Check project only for Reviewer 1
        if (existingRole.name === 'Reviewer 1') {
          if (!dto.projectId) {
            throw new BadRequestException(
              'Project is mandatory for Reviewer 1',
            );
          }

          // Optional: Validate if project really exists
          const project = await this.projectMasterRepository.findOne({
            where: { id: Number(dto.projectId) },
          });

          if (!project) {
            throw new BadRequestException('Project does not exist');
          }
        }

        // Save user after all validations
        userData = await this.userRepository.save(user);

        // Map project only for Reviewer 1
        if (existingRole.name === 'Reviewer 1') {
          await this.saveUserProjectMapping(
            userData.id,
            +dto.projectId,
            tokenDetails.userId,
          );
        }

        // Map project only for Reviewer 1
        if (existingRole.name === 'Reviewer 2') {
          await this.saveUserProjectMapping(
            userData.id,
            1,
            tokenDetails.userId,
          );

          await this.saveUserProjectMapping(
            userData.id,
            2,
            tokenDetails.userId,
          );
        }

        // Subject mapping for all reviewers
        await this.saveUserSubjectGradeMapping(
          userData.id,
          +dto.subjectId,
          null,
          tokenDetails.userId,
        );

        break;
      }

      case 'Principal': {
        if (!dto.regionId) {
          throw new BadRequestException('Region is mandatory for Principal');
        }

        if (!dto.schoolId) {
          throw new BadRequestException('School is mandatory for Principal');
        }

        // Optional: add validation for dto.school or dto.udiseCode if needed

        userData = await this.userRepository.save(user);

        await this.saveUserRegionSchoolMapping(
          userData.id,
          +dto.regionId,
          +dto.schoolId,
          dto.school,
          dto.udiseCode,
          tokenDetails.userId,
        );

        break;
      }

      case 'RO Officer': {
        if (!dto.regionId) {
          throw new BadRequestException('Region is mandatory for RO Officer');
        }

        // Optional: add validation for dto.school or dto.udiseCode if needed

        userData = await this.userRepository.save(user);

        await this.saveUserRegionSchoolMapping(
          userData.id,
          +dto.regionId,
          +dto.subjectId,
          dto.school,
          dto.udiseCode,
          tokenDetails.userId,
        );

        break;
      }

      default:
        // Optionally handle unknown user types
        break;
    }

    const emailResponse = await this.singleEmail(
      finalHtml,
      'Welcome to the CBA/CBL Dashboard - Your Login Details', //Subject of Email;
      decrypt(dto.email),
    );

    // ✅ If email sent successfully, update isEmailSent = 1

    if (emailResponse.success) {
      await this.userRepository.update(userData.id, { isEmailSent: 1 });
    }

    //return data;
    return 'User Created successfully';
  }

  generatePassword() {
    const uppercase = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    const lowercase = 'abcdefghijklmnopqrstuvwxyz';
    const numbers = '0123456789';
    const specialChars = '@#$%&*';

    const getRandomChar = (chars: string) =>
      chars[Math.floor(Math.random() * chars.length)];

    // Ensure all criteria are met
    let password =
      getRandomChar(uppercase) +
      getRandomChar(lowercase) +
      getRandomChar(numbers) +
      getRandomChar(specialChars);

    // Add remaining characters to meet minimum length (8)
    const allChars = uppercase + lowercase + numbers + specialChars;
    while (password.length < 8) {
      password += getRandomChar(allChars);
    }

    return password;
  }

  private buildUserEntity(
    dto: CreateUserDto,
    tokenDetails: any,
    password: string,
  ): UserMaster {
    const user = new UserMaster();
    user.fullName = dto.name;
    user.email = dto.email;
    user.phone = dto.phone || null;
    user.role = { id: dto.roleId } as RoleMaster;
    user.userType = { id: dto.userTypeId } as UserTypeMaster;
    user.password = password;
    user.status = +Status.FirstTime;
    user.isEmailSent = 0;
    user.createdBy = tokenDetails.userId;
    return user;
  }

  async getTemplate(
    userTypeId: string,
    communicationType: string,
    moduleName: string,
  ) {
    const template = await this.communicationTemplateMasterRepository.findOne({
      where: {
        userTypeId: +userTypeId,
        communicationType: communicationType,
        communicationName: moduleName,
      },
    });

    if (!template) {
      throw new NotFoundException('Template not found.');
    }

    return template;
  }

  dynamictemplate(
    template: any,
    replaceValues: { key: string; value: string }[],
  ): string {
    let result = template;

    for (const pair of replaceValues) {
      const regex = new RegExp(
        pair.key.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'),
        'g',
      ); // Escape special regex chars
      result = result.replace(regex, pair.value);
    }

    return result;
  }

  async singleEmailv(template: any, subject: any, email: string) {
    var mailOptions = {
      from: 'CBL-CBA <tech.rupantar@aurosociety.org>',
      to: email,
      subject: subject,
      html: template,
    };

    const dd = await this.transporter.sendMail(mailOptions);
    console.log(dd, 'Shajman');
  }

  async singleEmail(template: any, subject: any, email: string) {
    try {
      const info = await this.transporter.sendMail({
        from: 'CBL-CBA <tech.rupantar@aurosociety.org>',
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

  async saveUserProjectMapping(
    userId: number,
    projectId: number,
    createby: string,
  ) {
    const mapping = new UserProjectMapping();
    mapping.userId = userId;
    mapping.projectId = projectId;
    mapping.createdBy = { id: createby } as UserMaster;

    await this.userProjectMappingRepository.save(mapping);
  }

  async saveUserSubjectGradeMapping(
    userId: number,
    subjectId: number,
    gradeId: number,
    createby: string,
  ): Promise<void> {
    const mapping = new UserSubjectMapping();
    mapping.userId = userId;
    mapping.subjectId = subjectId;
    mapping.gradeId = gradeId;
    mapping.createdBy = { id: +createby } as any;

    await this.userSubjectMappingRepository.save(mapping);
  }

  async saveUserRegionSchoolMapping(
    userId: number,
    regionId: number,
    schoolId?: number,
    school?: string,
    udiseCode?: string,
    createby?: string,
  ): Promise<void> {
    const mapping = new UserRegionSchoolMapping();
    mapping.userId = userId;
    mapping.regionId = regionId;

    if (schoolId > 0) {
      mapping.schoolId = schoolId;
    }

    if (udiseCode != '' && udiseCode != null) {
      mapping.udiseCode = udiseCode;
    }

    if (school != '' && school != null) {
      mapping.school = school;
    }

    mapping.createdBy = { id: +createby } as any; // Or cast to UserMaster if applicable

    await this.userRegionSchoolMappingRepository.save(mapping);
  }

  async gradeList(): Promise<any> {
    try {
      const grades = await this.gradeMasterRepository
        .createQueryBuilder('g')
        .select([
          'g.id as id',
          'g.name as name',
          'g.priority as priority',
          'g.colour as colour',
          'g.status as status',
        ])
        .where('g.status = 1')
        .orderBy('g.id', 'ASC')
        .getRawMany();

      return grades;
    } catch (err) {
      if (err.status) {
        throw err;
      }
      throw new HttpException(err, HttpStatus.BAD_REQUEST);
    }
  }

  async projectType(): Promise<any> {
    try {
      const grades = await this.projectMasterRepository
        .createQueryBuilder('p')
        .select(['p.id as id', 'p.name as name'])
        .orderBy('p.id', 'ASC')
        .getRawMany();

      return grades;
    } catch (err) {
      if (err.status) {
        throw err;
      }
      throw new HttpException(err, HttpStatus.BAD_REQUEST);
    }
  }

  async menuListByRole(userId: number) {
    try {
      const menu = await this.userRepository.query(
        ` SELECT um.roleId, rm.name role, mm.id menuId,mm.name menu,mm.parentId,mm.menuLink FROM usermaster um
            INNER JOIN rolemaster rm ON rm.id = um.roleId
            INNER JOIN rolemenumapping rmm ON rmm.roleId = um.roleId
            INNER JOIN menumaster mm ON mm.id = rmm.menuId
            WHERE um.id = ? order by mm.id ASC ; `,
        [userId],
      );
      if (!menu.length) {
        throw new HttpException('Menu not found', HttpStatus.NOT_FOUND);
      }

      return menu;
    } catch (err) {
      if (err.status) throw err;
      throw new HttpException(err, HttpStatus.BAD_REQUEST);
    }
  }

  async regionList(): Promise<any> {
    try {
      const region = await this.regionMasterRepository
        .createQueryBuilder('r')
        .select(['r.id as id', 'r.name as name'])
        .orderBy('r.id', 'ASC')
        .getRawMany();

      return region;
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

      const token = this.jwtService.sign(
        { userId: user.id },
        { expiresIn: process.env.JWT_EXPIRE_FORGET },
      );

      const resetLink = `${process.env.RESET_PASSWORD_BASE_URL}?token=${token}`;

      let template: any = await this.getTemplate(
        '5',
        CommunicationType.EMAIL,
        CommunicationName.FORGET_PASSWORD,
      );

      const jwtExpireForget = process.env.JWT_EXPIRE_FORGET; // e.g., "15m"

      // Extract numeric value using regex or parseInt
      const expiryMinutes = parseInt(jwtExpireForget, 10); // 15

      const finalHtml = this.dynamictemplate(template.templateText, [
        { key: '{{name}}', value: user.fullName },
        { key: '{{expiryMinutes}}', value: expiryMinutes.toString() },

        { key: '{{resetPasswordLink}}', value: resetLink },
        { key: '{{supportEmail}}', value: process.env.SUPPORT_EMAIL },
      ]);

      // return decrypt(email);

      const emailResponse = await this.singleEmail(
        finalHtml,
        'Password Reset Request for CBA/CBL Dashboard', //Subject of Email;
        decrypt(email),
      );

      // ✅ If email sent successfully, update isEmailSent = 1

      //return data;
      return 'Password reset link sent to your email.';
    } catch (error) {
      if (error instanceof NotFoundException) {
        throw error; // propagate 404 error
      }

      throw new InternalServerErrorException(
        'Something went wrong. Please try again later.',
      );
    }
  }

  async updatePassword(
    userId: number,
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

      //const hashedPassword = await bcrypt.hash(newPassword, 10);

      await this.userRepository.update(userId, {
        password: hashedPassword,
        status: 1,
      });

      //Send Email Notification to User
      await this.emailNotificationService.updatePasswordEmail(user);

      return 'Password updated successfully';
    } catch (error) {
      throw new HttpException(error, HttpStatus.BAD_REQUEST);
    }
  }

  async fetchSchoolByUdiseCode(udiseCode: string): Promise<any> {
    try {
      const url =
        'https://api-school.projectinclusion.in/api/SchoolMaster/GetSchoolByUdiseCode';

      const response = await firstValueFrom(
        this.httpService.get(url, {
          params: { udiseCode },
        }),
      );

      const data = response.data;
      console.log('API response status:', data.status);

      if (data.status === 1) {
        console.log('Inside IF: School found');
        return data.response[0];
      } else {
        console.log('Inside ELSE: School not found');
        throw new NotFoundException('School not found');
      }
    } catch (error) {
      if (error instanceof HttpException) {
        throw error;
      }

      throw new HttpException(
        {
          status: false,
          message: 'Failed to fetch school',
          error: error?.response?.data || error.message,
        },
        error?.response?.status || HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  async statusUpdateUser(
    userId: string,
    statusDto: StatusDto,
    tokenDetails: any,
  ) {
    try {
      const user = await this.userRepository.findOne({
        where: { id: userId },
      });

      if (!user) {
        throw new HttpException('No User Found', HttpStatus.NOT_FOUND);
      }

      if (+user.status == +statusDto.status) {
        throw new HttpException(
          `User already has status: ${user.status}`,
          HttpStatus.BAD_REQUEST,
        );
      }

      user.status = +statusDto.status;
      user.updatedBy = tokenDetails.userId;
      await this.userRepository.save(user);
      return 'Update successfully';
    } catch (err) {
      if (err.status) {
        throw err;
      }
      throw new HttpException(err, HttpStatus.BAD_REQUEST);
    }
  }

  async getUserByUserId(userId: string, tokenDetails: any) {
    try {
      const user = await this.userRepository.findOne({
        where: { id: userId },
        relations: ['userType'], // preload userType relation to avoid additional query
      });

      if (!user) {
        throw new HttpException('No User Found', HttpStatus.NOT_FOUND);
      }

      const userType = user.userType?.name;
      if (!userType) {
        throw new HttpException('No User Type Found', HttpStatus.NOT_FOUND);
      }

      let userData: any;

      switch (userType) {
        case 'KV Head':
        case 'Admin':
        case 'Allocator':
          userData = user;
          break;

        case 'Reviewer':
          console.log('reviewer');
          const projectMapping = await this.getUserProjectMappings(+user.id);
          userData = projectMapping;
          break;

        case 'Principal':
        case 'RO Officer':
          const regionSchoolMapping = await this.getUserRegionSchoolMapping(
            +user.id,
          );
          userData = regionSchoolMapping;
          break;

        default:
          // Unknown user type, optionally handle
          break;
      }

      return userData;
    } catch (err) {
      if (err.status) {
        throw err;
      }
      throw new HttpException(
        err.message || 'Something went wrong',
        HttpStatus.BAD_REQUEST,
      );
    }
  }

  async getUserProjectMappings(userId: number) {
    const projectQb = this.userProjectMappingRepository
      .createQueryBuilder('projectMapping')
      .select('GROUP_CONCAT(projectMapping.projectId)', 'project_ids')
      .where('projectMapping.status = 1')
      .andWhere('projectMapping.userId = :userId', { userId });

    const subjectQb = this.userSubjectMappingRepository
      .createQueryBuilder('subjectMapping')
      .select('GROUP_CONCAT(subjectMapping.subjectId)', 'subject_ids')
      .where('subjectMapping.status = 1')
      .andWhere('subjectMapping.userId = :userId', { userId });

    const gradeQb = this.userSubjectMappingRepository
      .createQueryBuilder('gradeMapping')
      .select(
        `GROUP_CONCAT(DISTINCT IF(gradeMapping.gradeId IS NULL, '', gradeMapping.gradeId))`,
        'grade_ids',
      )
      .where('gradeMapping.status = 1')
      .andWhere('gradeMapping.userId = :userId', { userId });

    const userQb = this.userProjectMappingRepository
      .createQueryBuilder('mapping')
      .leftJoin('mapping.user', 'user')
      .select([
        'user.id AS user_id',
        'user.fullName AS user_fullName',
        'user.email AS user_email',
        'user.phone AS user_phone',
        'user.password AS user_password',
        'user.isEmailSent AS user_isEmailSent',
        'user.status AS user_status',
        'user.token AS user_token',
        'user.createdBy AS user_createdBy',
        'user.updatedBy AS user_updatedBy',
        'user.createdAt AS user_createdAt',
        'user.updatedAt AS user_updatedAt',
        'user.roleId AS user_roleId',
        'user.userTypeId AS user_userTypeId',
        `(${projectQb.getQuery()}) AS project_ids`,
        `(${subjectQb.getQuery()}) AS subject_ids`,
        `(${gradeQb.getQuery()}) AS grade_ids`,
      ])
      .where('mapping.userId = :userId', { userId })
      .groupBy('user.id');

    const rawResult = await userQb.setParameters({ userId }).getRawOne();

    // Remove user_ prefix from keys
    const data = Object.entries(rawResult).reduce((acc, [key, value]) => {
      if (key.startsWith('user_')) {
        acc[key.replace(/^user_/, '')] = value;
      } else {
        acc[key] = value;
      }
      return acc;
    }, {} as Record<string, any>);

    return data;
  }

  async getUserRegionSchoolMapping(userId: number) {
    return await this.userProjectMappingRepository
      .createQueryBuilder('mapping')
      .leftJoin('mapping.user', 'user')
      .leftJoin(
        UserRegionSchoolMapping,
        'ursm',
        'ursm.userId = user.id AND ursm.status = 1',
      )
      .select([
        'user.id AS id',
        'user.fullName AS fullName',
        'user.email AS email',
        'user.phone AS phone',
        'user.password AS password',
        'user.isEmailSent AS isEmailSent',
        'user.status AS status',
        'user.token AS token',
        'user.createdBy AS createdBy',
        'user.updatedBy AS updatedBy',
        'user.createdAt AS createdAt',
        'user.updatedAt AS updatedAt',
        'user.roleId AS roleId',
        'user.userTypeId AS userTypeId',
        'ursm.regionId AS regionId',
        'ursm.udiseCode AS udiseCode',
        'ursm.school AS school',
        'ursm.schoolId AS schoolId',
      ])
      .where('mapping.userId = :userId', { userId })
      .andWhere('mapping.status = 1')
      .groupBy('user.id')
      .getRawOne();
  }

  async updateUser(
    userId: string,
    tokenDetails: any,
    updateUserDto: UpdateUserDto,
  ) {
    try {
      const user = await this.userRepository.findOne({
        where: { id: userId },
        relations: ['userType'],
      });
      if (!user) {
        throw new HttpException('No User Found', HttpStatus.NOT_FOUND);
      }
      if (
        user.userType.name == 'Super Admin' ||
        user.userType.name == 'Teacher'
      ) {
        throw new HttpException(
          'This user type can not update',
          HttpStatus.BAD_REQUEST,
        );
      }
      const role = await this.roleMasterRepository.findOne({
        where: { id: updateUserDto.roleId },
      });
      if (!role) {
        throw new Error('Invalid role ');
      }
      const userType = await this.userTypeMasterRepository.findOne({
        where: { id: updateUserDto.userTypeId },
      });
      if (!userType) {
        throw new Error('Invalid user type ID');
      }
      user.role = role;
      user.userType = userType;
      user.phone = updateUserDto.phone ?? user.phone;
      user.updatedBy = tokenDetails.userId;
      await this.userRepository.save(user);
      return 'Update successfully';
    } catch (err) {
      if (err.status) {
        throw err;
      }
      throw new HttpException(err, HttpStatus.BAD_REQUEST);
    }
  }

  async userList(
    userTypeId: string,
    name: string,
    page: number,
    limit: number,
    tokenDetails: any,
  ) {
    try {
      const user = await this.userRepository.findOne({
        select: ['id'],
        where: { id: tokenDetails.userId },
        relations: ['userType'],
      });
      // If Access Token For Super Admin Then Return User List for Admin User Type // Call Same Function As Admin/Allocator/KV HEAD
      if (user.userType.name == 'Super Admin') {
        return this.findAdminAllocatorKVHead(page, limit, 'Admin');
      } else {
        const userType = await this.userTypeMasterRepository.findOne({
          select: ['id', 'name'],
          where: { id: userTypeId },
        });

        if (!userType) {
          throw new HttpException('Invalid User Type', HttpStatus.BAD_REQUEST);
        }
        if (userType.name == 'Admin' || userType.name == 'Super Admin') {
          throw new HttpException('Access Denied', HttpStatus.BAD_REQUEST);
        }

        // If Access Token For Admin Then Return User List for Allocator  User Type // Call Same Function As Admin/Allocator/KV HEAD
        if (userType.name == 'Allocator') {
          return this.findAdminAllocatorKVHead(
            page,
            limit,
            userType.name,
            name,
          );
        }
        // If Access Token For Reviewer Then Return User List for Reviewer(R1&R2)
        if (userType.name == 'Reviewer') {
          return this.findReviewer(page, limit, userType.name, name);
        }
        // If Access Token For KV Head Then Return User List for KV Head  // Call Same Function As Admin/Allocator/KV HEAD
        if (userType.name == 'KV Head') {
          return this.findAdminAllocatorKVHead(
            page,
            limit,
            userType.name,
            name,
          );
        }
        // If Access Token For RO Officer Then Return User List for Regional Officer  User Type
        if (userType.name == 'RO Officer') {
          return this.findRegionalOfficer(page, limit, userType.name, name);
        }
        // If Access Token For Principal Then Return User List for Principal User Type
        if (userType.name == 'Principal') {
          return this.findPrincipal(page, limit, userType.name, name);
        }
      }
    } catch (err) {
      if (err.status) {
        throw err;
      }
      throw new HttpException(err, HttpStatus.BAD_REQUEST);
    }
  }

  async findAdminAllocatorKVHead(
    page: number,
    limit: number,
    userTypeName: string,
    name?: string,
  ) {
    try {
      const offset = calculateOffset(page, limit);

      const query = this.userRepository
        .createQueryBuilder('um')
        .innerJoin('um.userType', 'utm') // Join with UserTypeMaster
        .innerJoin('um.role', 'rm') // Join with RoleMaster
        .where('utm.name = :userTypeName', { userTypeName });

      if (name) {
        query.andWhere('um.fullName LIKE :name', { name: `%${name}%` });
      }

      const users = await query
        .select([
          'um.id AS id',
          'um.fullName AS fullName',
          'um.email AS email',
          'um.phone AS phone',
          'utm.id AS userTypeId',
          'utm.name AS userType',
          'rm.id AS roleId',
          'rm.name AS role',
          'um.status status',
        ])
        .limit(limit)
        .offset(offset)
        .getRawMany();

      // Get total count with the same filters
      const countQuery = this.userRepository
        .createQueryBuilder('um')
        .innerJoin('um.userType', 'utm')
        .where('utm.name = :userTypeName', { userTypeName });

      if (name) {
        countQuery.andWhere('um.fullName LIKE :name', { name: `%${name}%` });
      }

      const totalCount = await countQuery.getCount();

      return {
        results: users,
        page,
        limit,
        totalCount,
      };
    } catch (err) {
      if (err.status) throw err;
      throw new HttpException(err, HttpStatus.BAD_REQUEST);
    }
  }

  async findReviewer(
    page: number,
    limit: number,
    userTypeName: string,
    name?: string,
  ) {
    try {
      const offset = calculateOffset(page, limit);

      const query = this.userRepository
        .createQueryBuilder('um')
        .innerJoin('um.userType', 'utm')
        .innerJoin('um.role', 'rm')
        .leftJoin(UserSubjectMapping, 'usm', 'usm.user = um.id')
        .leftJoin(SubjectMaster, 'sm', 'sm.id = usm.subject')
        .leftJoin(UserProjectMapping, 'upm', 'upm.user = um.id')
        .leftJoin(ProjectMaster, 'pm', 'pm.id = upm.project')

        .where('utm.name = :userTypeName', { userTypeName });

      if (name) {
        query.andWhere('um.fullName LIKE :name', { name: `%${name}%` });
      }

      const users = await query
        .select([
          'um.id AS id',
          'um.fullName AS fullName',
          'um.email AS email',
          'um.phone AS phone',
          'utm.id AS userTypeId',
          'utm.name AS userType',
          'rm.id AS roleId',
          'rm.name AS role',
          'usm.subjectId AS subjectId',
          'upm.projectId AS projectId',
          'pm.name AS project',
          'sm.name AS subjectName',
          'um.status status',
        ])
        .groupBy('um.id')
        .limit(limit)
        .offset(offset)
        .getRawMany();

      // Get total count with the same filters
      const countQuery = this.userRepository
        .createQueryBuilder('um')
        .innerJoin('um.userType', 'utm')
        .innerJoin('um.role', 'rm')
        .leftJoin(UserSubjectMapping, 'usm', 'usm.user = um.id')
        .leftJoin(UserProjectMapping, 'upm', 'upm.user = um.id')
        .leftJoin(SubjectMaster, 'sm', 'sm.id = usm.subject')
        .leftJoin(ProjectMaster, 'pm', 'pm.id = upm.project')
        .where('utm.name = :userTypeName', { userTypeName });

      if (name) {
        countQuery.andWhere('um.fullName LIKE :name', { name: `%${name}%` });
      }

      const totalCount = await countQuery.getCount();

      return {
        results: users,
        page,
        limit,
        totalCount,
      };
    } catch (err) {
      if (err.status) throw err;
      throw new HttpException(err, HttpStatus.BAD_REQUEST);
    }
  }

  async findRegionalOfficer(
    page: number,
    limit: number,
    userTypeName: string,
    name?: string,
  ) {
    try {
      const offset = calculateOffset(page, limit);

      const query = this.userRepository
        .createQueryBuilder('um')
        .innerJoin('um.userType', 'utm')
        .innerJoin('um.role', 'rm')
        .innerJoin(UserRegionSchoolMapping, 'ursm', 'ursm.user = um.id')
        .innerJoin(RegionMaster, 'rgm', 'rgm.id = ursm.region')
        .where('utm.name = :userTypeName', { userTypeName });

      if (name) {
        query.andWhere('um.fullName LIKE :name', { name: `%${name}%` });
      }

      const users = await query
        .select([
          'um.id AS id',
          'um.fullName AS fullName',
          'um.email AS email',
          'um.phone AS phone',
          'utm.id AS userTypeId',
          'utm.name AS userType',
          'rm.id AS roleId',
          'rm.name AS role',
          'ursm.regionId AS regionId',
          'rgm.name AS regionName',
          'um.status status',
        ])
        .limit(limit)
        .offset(offset)
        .getRawMany();

      // Get total count with the same filters
      const countQuery = this.userRepository
        .createQueryBuilder('um')
        .innerJoin('um.userType', 'utm')
        .innerJoin('um.role', 'rm')
        .innerJoin(UserRegionSchoolMapping, 'ursm', 'ursm.user = um.id')
        .innerJoin(RegionMaster, 'rgm', 'rgm.id = ursm.region')
        .where('utm.name = :userTypeName', { userTypeName });

      if (name) {
        countQuery.andWhere('um.fullName LIKE :name', { name: `%${name}%` });
      }

      const totalCount = await countQuery.getCount();

      return {
        results: users,
        page,
        limit,
        totalCount,
      };
    } catch (err) {
      if (err.status) throw err;
      throw new HttpException(err, HttpStatus.BAD_REQUEST);
    }
  }

  async findPrincipal(
    page: number,
    limit: number,
    userTypeName: string,
    name?: string,
  ) {
    try {
      const offset = calculateOffset(page, limit);

      const query = this.userRepository
        .createQueryBuilder('um')
        .innerJoin('um.userType', 'utm')
        .innerJoin('um.role', 'rm')
        .innerJoin(UserRegionSchoolMapping, 'ursm', 'ursm.user = um.id')
        .innerJoin(RegionMaster, 'rgm', 'rgm.id = ursm.region')
        .where('utm.name = :userTypeName', { userTypeName });

      if (name) {
        query.andWhere('um.fullName LIKE :name', { name: `%${name}%` });
      }

      const users = await query
        .select([
          'um.id AS id',
          'um.fullName AS fullName',
          'um.email AS email',
          'um.phone AS phone',
          'utm.id AS userTypeId',
          'utm.name AS userType',
          'rm.id AS roleId',
          'rm.name AS role',
          'ursm.regionId AS regionId',
          'rgm.name AS regionName',
          'ursm.schoolid AS schoolId',
          'ursm.school AS schoolName',
          'ursm.udiseCode AS udiseCode',
          'um.status status',
        ])
        .limit(limit)
        .offset(offset)
        .getRawMany();

      // Get total count with the same filters
      const countQuery = this.userRepository
        .createQueryBuilder('um')
        .innerJoin('um.userType', 'utm')
        .innerJoin('um.role', 'rm')
        .innerJoin(UserRegionSchoolMapping, 'ursm', 'ursm.user = um.id')
        .innerJoin(RegionMaster, 'rgm', 'rgm.id = ursm.region')
        .where('utm.name = :userTypeName', { userTypeName });

      if (name) {
        countQuery.andWhere('um.fullName LIKE :name', { name: `%${name}%` });
      }

      const totalCount = await countQuery.getCount();

      return {
        results: users,
        page,
        limit,
        totalCount,
      };
    } catch (err) {
      if (err.status) throw err;
      throw new HttpException(err, HttpStatus.BAD_REQUEST);
    }
  }

  async encrpytion(key: string) {
    return encrypt(key);
  }

  async decryption(key: string) {
    return decrypt(key);
  }

  async changePassword(userId: number, newPassword: string) {
    try {
      const user = await this.userRepository.findOne({ where: { id: userId } });
      if (!user) {
        throw new NotFoundException('User not found');
      }

      const hashedPassword = await bcrypt.hash(newPassword, 10);

      await this.userRepository.update(userId, {
        password: hashedPassword,
        status: 1,
      });

      //Send Email Notification to User
      await this.emailNotificationService.updatePasswordEmail(user);

      return 'Password updated successfully';
    } catch (error) {
      throw new HttpException(error, HttpStatus.BAD_REQUEST);
    }
  }

  async qualificationList(): Promise<any> {
    try {
      const grades = await this.qualificationMasterRepository
        .createQueryBuilder('q')
        .select(['q.id as id', 'q.name as name'])
        .where('q.status = 1')
        .getRawMany();

      return grades;
    } catch (err) {
      if (err.status) {
        throw err;
      }
      throw new HttpException(err, HttpStatus.BAD_REQUEST);
    }
  }
}
