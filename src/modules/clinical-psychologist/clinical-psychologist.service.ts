import {
  BadRequestException,
  ConflictException,
  HttpException,
  HttpStatus,
  Injectable,
  InternalServerErrorException,
} from '@nestjs/common';
import { CreateClinicalPsychologistDto } from './dto/create-clinical-psychologist.dto';
import { UpdateClinicalPsychologistDto } from './dto/update-clinical-psychologist.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { cache } from 'src/utils/cache';
import { DataSource } from 'typeorm';
import {
  FormMaster,
  FormStepTracking,
  SlotBookingMaster,
  SlotTimeMaster,
  TransferMapping,
} from '../slots/entities/slot.entity';
import { Connection, MoreThan, Repository } from 'typeorm';
import {
  UserMaster,
  UserSpecializationMapping,
} from '../users/entities/user.entity';
import { Student } from '../students/entities/student.entity';
import { StudentCaseManagerMapping } from '../students/entities/student-case-manager-mapping.entity';
import { AssignCaseManagerDto } from './dto/assign-case-manager.dto';
import { calculateOffset, validateBase64Images } from 'src/utils/utils';
import { CaseStudyStudentMapping } from './entities/caseStudyStudentMapping.entity';
import { UpsertCaseStudyDto } from './dto/upsert-case-study.dto';
import { EducatorMaster } from '../special-educator/entities/educator.entity';
import { CpChildInformation } from './entities/cpChildInformation.entity';
import { UpsertCpChildInformationDto } from './dto/upsert-cp-child-information.dto';
import {
  RoleMaster,
  SpecializationMaster,
} from '../roles/entities/role.entity';
import {
  CpsDiagnosis,
  CpsFamilyHistory,
  CpsFineMotorCognition,
  CpsGeneralObservation,
  CpsGrossMotor,
  CpsLanguage,
  CpsMedicalHistory,
  CpsNeonatalHistory,
  CpsPerenatalBirthHistory,
  CpsPlayHistory,
  CpsPostNatalHistory,
  CpsScholasticHistory,
  CpsSelfHelp,
  CpsSocialDevelopment,
  CpsSocialEnvironmentalHistory,
} from './entities/clinical-psychologist.entity';
import { UpsertCpsPerenatalBirthHistoryDto } from './dto/upsert-cps-perenatal-birth-history.dto';
import { UpsertCpsNeonatalHistoryDto } from './dto/upsert-cps-neonatal-history.dto';
import { request } from 'https';
import { catchError, throwError } from 'rxjs';
import { UpsertCpsPostNatalHistoryDto } from './dto/upsert-cps-post-natal-history.dto';
import { UpsertCpsGrossMotorDto } from './dto/upsert-cps-gross-motor.dto';
import { UpsertCpsFineMotorCognitionDto } from './dto/upsert-cps-fine-motor-cognition.dto';
import { UpsertCpsLanguageDto } from './dto/upsert-cps-language.dto';
import { UpsertCpsSocialDevelopmentDto } from './dto/upsert-cps-social-development.dto';
import { UpsertCpsSelfHelpDto } from './dto/upsert-cps-self-help.dto';
import { UpsertCpsMedicalHistoryDto } from './dto/upsert-cps-medical-history.dto';
import { UpsertCpsFamilyHistoryDto } from './dto/upsert-cps-family-history.dto';
import { UpsertCpsSocialEnvironmentalHistoryDto } from './dto/upsert-cps-social-environmental-history.dto';
import { UpsertCpsScholasticHistoryDto } from './dto/upsert-cps-scholastic-history.dto';
import { UpsertCpsPlayHistoryDto } from './dto/upsert-cps-play-history.dto';
import { UpsertCpsGeneralObservationDto } from './dto/upsert-cps-general-observation.dto';
import { UpsertCpsDiagnosisDto } from './dto/upsert-cps-diagnosis.dto';
import { CpsHomeEnvironment } from './entities/cpshome.entity';
import { UpsertHomeDto } from './dto/cps-home.dto';
import { CenterMaster } from '../center/entities/center.entity';
import { genogram } from 'src/constants/constants';

@Injectable()
export class ClinicalPsychologistService {
  constructor(
    private readonly dataSource: DataSource,
    @InjectRepository(SlotBookingMaster)
    private readonly slotBookingMasterRepository: Repository<SlotBookingMaster>,

    @InjectRepository(CaseStudyStudentMapping)
    private readonly caseStudyRepository: Repository<CaseStudyStudentMapping>,
    private readonly cache: cache,
    private readonly connection: Connection,
    @InjectRepository(TransferMapping)
    private readonly transferMappingRepository: Repository<TransferMapping>,
    @InjectRepository(FormMaster)
    private readonly formMasterRepository: Repository<FormMaster>,
    @InjectRepository(CpChildInformation)
    private readonly cpChildInformationRepository: Repository<CpChildInformation>,
    @InjectRepository(Student)
    private readonly studentRepository: Repository<Student>,
    @InjectRepository(UserMaster)
    private readonly userRepository: Repository<UserMaster>,
    @InjectRepository(SpecializationMaster)
    private readonly specializationMasterRepo: Repository<SpecializationMaster>,
    @InjectRepository(CpsPerenatalBirthHistory)
    private readonly cpsPerenatalBirthHistoryRepository: Repository<CpsPerenatalBirthHistory>,
    @InjectRepository(CpsNeonatalHistory)
    private readonly cpsNeonatalHistoryRepository: Repository<CpsNeonatalHistory>,
    @InjectRepository(CpsPostNatalHistory)
    private readonly cpsPostNatalHistoryRepository: Repository<CpsPostNatalHistory>,
    @InjectRepository(CpsGrossMotor)
    private readonly cpsGrossMotorRepository: Repository<CpsGrossMotor>,
    @InjectRepository(CpsFineMotorCognition)
    private readonly cpsFineMotorCognitionRepository: Repository<CpsFineMotorCognition>,
    @InjectRepository(CpsLanguage)
    private readonly cpsLanguageRepository: Repository<CpsLanguage>,
    @InjectRepository(CpsSocialDevelopment)
    private readonly cpsSocialDevelopmentRepository: Repository<CpsSocialDevelopment>,
    @InjectRepository(CpsSelfHelp)
    private readonly cpsSelfHelpRepository: Repository<CpsSelfHelp>,
    @InjectRepository(CpsMedicalHistory)
    private readonly cpsMedicalHistoryRepository: Repository<CpsMedicalHistory>,
    @InjectRepository(CpsFamilyHistory)
    private readonly cpsFamilyHistoryRepository: Repository<CpsFamilyHistory>,
    @InjectRepository(CpsSocialEnvironmentalHistory)
    private readonly cpsSocialEnvironmentalHistoryRepository: Repository<CpsSocialEnvironmentalHistory>,
    @InjectRepository(CpsScholasticHistory)
    private readonly cpsScholasticHistoryRepository: Repository<CpsScholasticHistory>,
    @InjectRepository(CpsPlayHistory)
    private readonly cpsPlayHistoryRepository: Repository<CpsPlayHistory>,
    @InjectRepository(CpsGeneralObservation)
    private readonly cpsGeneralObservationRepository: Repository<CpsGeneralObservation>,
    @InjectRepository(CpsDiagnosis)
    private readonly cpsDiagnosisRepository: Repository<CpsDiagnosis>,
    @InjectRepository(FormStepTracking)
    private readonly formStepTrackingRepository: Repository<FormStepTracking>,
    @InjectRepository(CpsHomeEnvironment)
    private readonly cpsHomeEnvironmentRepository: Repository<CpsHomeEnvironment>,
    @InjectRepository(UserSpecializationMapping)
    private readonly userSpecializationMappingRepository: Repository<UserSpecializationMapping>,
  ) {}

  async upcomingSession(userId: number, page: number, limit: number) {
    try {
      const specialization = await this.connection.query(
        `SELECT sm.id,sm.name,usm.userId FROM userspecializationmapping usm
          INNER JOIN specializationmaster sm ON sm.id = usm.specializationId
          WHERE usm.userId = ?`,
        [userId],
      );

      const offset = calculateOffset(page, limit);

      const baseFrom = ` FROM slotbookingmaster sbm
                          INNER JOIN usermaster um ON um.id = sbm.userId
                          INNER JOIN slottimemaster stm ON stm.id = sbm.slotId 
                          INNER JOIN studentmaster sm ON sm.id = sbm.studentId
                          WHERE sbm.userId = ? 
                          AND sbm.STATUS = 2 `;

      // ✅ TOTAL COUNT QUERY
      const countQuery = `SELECT COUNT(*) AS total ${baseFrom}`;
      const totalResult = await this.connection.query(countQuery, [userId]);
      const total = totalResult[0].total;

      // ✅ DATA QUERY WITH PAGINATION
      const dataQuery = ` SELECT 
        TRIM(CONCAT(COALESCE(um.firstName,''),' ',COALESCE(um.lastName,''))) AS userName,
        sm.id AS studentId, 
        sm.name AS studentName,
        stm.startTime, 
        stm.endTime, 
        sbm.bookingDate
      ${baseFrom}
      LIMIT ? OFFSET ?
    `;

      const data = await this.connection.query(dataQuery, [
        userId,
        +limit,
        offset,
      ]);

      // ✅ Convert specialization to comma string
      const specializationNames = specialization.map((s) => s.name).join(', ');

      // ✅ Attach to each record
      const updatedData = data.map((item) => ({
        ...item,
        specialization: specializationNames,
      }));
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

  async stats(userId: number) {
    try {
      const sql = `SELECT
                    (SELECT COUNT(*) 
                    FROM transfermapping tm 
                    WHERE tm.toId = ? AND tm.finalSubmit = 0) AS historyForm,

                    (SELECT COUNT(DISTINCT sb.studentId) 
                    FROM slotbookingmaster sb 
                    WHERE sb.userId = ?) AS assignedStudents,

                    (SELECT COUNT(*)
                    FROM transfermapping tm
                    WHERE tm.fromId = ? AND tm.finalSubmit = 0 AND tm.fromSpecializationId != 7) AS dueAssessment`;
      const result = await this.connection.query(sql, [userId, userId, userId]);
      return {
        assignedStudents: result[0]?.assignedStudents,
        historyForm: result[0]?.historyForm,
        assessmentDue: result[0]?.dueAssessment,
      };
    } catch (err) {
      if (err.status) throw err;
      if (err.response) {
        throw new HttpException(err.response.data.error, err.response.status);
      }
      throw new HttpException(err, HttpStatus.BAD_REQUEST);
    }
  }

  async formList(userId: number, studentId: string, specializationId: number) {
    try {
      const forms = await this.formMasterRepository.find({
        where: {
          specialization: { id: specializationId.toString() },
          priority: MoreThan(0),
        },
        //  relations: ['role'],
      });

      const formTransformData = this.groupFormsList(forms);

      const result = await this.calculateFormPercentages(
        formTransformData, // your JSON tree
        studentId,
        userId,
      );
      return result;
    } catch (err) {
      if (err.status) throw err;
      if (err.response) {
        throw new HttpException(err.response.data.error, err.response.status);
      }
      throw new HttpException(err, HttpStatus.BAD_REQUEST);
    }
  }

  async assessments(
    userId: number,
    page: number,
    limit: number,
    search?: string,
    status?: number,
  ) {
    try {
      const skip = (page - 1) * limit;

      const qb = this.slotBookingMasterRepository
        .createQueryBuilder('sb')
        .innerJoin('studentmaster', 'student', 'student.id = sb.studentId')
        .innerJoin('slottimemaster', 'slot', 'slot.id = sb.slotId')
        .where('sb.userId = :userId', { userId })
        .andWhere('sb.sessionType = :sessionType', { sessionType: 1 });

      if (status !== undefined) {
        qb.andWhere('sb.status = :status', { status });
      }

      if (search) {
        qb.andWhere(`student.name LIKE :search`, {
          search: `%${search}%`,
        });
      }

      const total = await qb.getCount();

      qb.select([
        'sb.id AS sessionId',
        'sb.userId AS userId',
        'sb.studentId AS studentId',
        'student.name AS studentName',
        'student.gender AS gender',
        'student.dob AS dob',
        'TIMESTAMPDIFF(YEAR, student.dob, CURDATE()) AS age',
        'student.gradeId AS gradeId',
        'student.fatherName AS fatherName',
        'slot.startTime AS startTime',
        'slot.endTime AS endTime',
        'sb.bookingDate AS bookingDate',
        'sb.status AS status',
      ])
        .limit(limit)
        .offset(skip);
      //fixes
      const studentList = await qb.getRawMany();
      // const transferMapping = await this.transferMappingRepository
      //   .createQueryBuilder('tm')
      //   .innerJoin('educatormaster', 'em', 'em.userId = tm.toId')
      //   .select([
      //     'tm.id AS transferId',
      //     'tm.fromId AS fromId',
      //     'tm.toId AS toId',
      //     'tm.studentId AS studentId',
      //     'em.name AS educatorName',
      //   ])
      //   .where('tm.fromId = :userId', { userId })
      //   .getRawMany();
      const transferMapping = await this.transferMappingRepository
        .createQueryBuilder('tm')
        .innerJoin('educatormaster', 'em', 'em.userId = tm.toId')
        .innerJoin(
          'userspecializationmapping',
          'usm',
          'usm.userId = em.userId ',
        )
        .innerJoin('specializationmaster', 'sm', 'sm.id = usm.specializationId')
        .select([
          'tm.id AS transferId',
          'tm.fromId AS fromId',
          'tm.toId AS toId',
          'tm.studentId AS studentId',
          "CONCAT(em.name, ' (', GROUP_CONCAT(sm.name SEPARATOR ', '), ')') AS educatorName",
        ])
        .where('tm.fromId = :userId', { userId })
        .andWhere('tm.fromSpecializationId != :specId', { specId: 7 })
        .groupBy('tm.id, tm.fromId, tm.toId, tm.studentId, em.name')
        .getRawMany();
      const finalData = this.mergeStudentTransfers(
        studentList,
        transferMapping,
      );

      return {
        total,
        page,
        limit,
        finalData,
      };
    } catch (err) {
      if (err.status) throw err;
      if (err.response) {
        throw new HttpException(err.response.data.error, err.response.status);
      }
      throw new HttpException(err, HttpStatus.BAD_REQUEST);
    }
  }

  private mergeStudentTransfers(studentList, transferList) {
    // Step 1: Build transfer map
    const transferMap = {};

    transferList.forEach((t) => {
      if (!transferMap[t.studentId]) {
        transferMap[t.studentId] = [];
      }
      transferMap[t.studentId].push(t.educatorName);
    });

    // Step 2: Merge with student list
    const result = studentList.map((student) => ({
      ...student,
      transferredEducators: transferMap[student.studentId] || [],
    }));

    return result;
  }

  private groupFormsList(forms) {
    const map = {};
    const tree = [];

    // Step 1: Create map of all forms
    forms.forEach((f) => {
      map[f.id] = {
        id: f.id,
        name: f.name,
        tableName: f.tableName,
        priority: f.priority,
        parentId: f.parentId,
        children: [],
      };
    });

    // Step 2: Build tree using parentId
    forms.forEach((f) => {
      if (f.parentId) {
        map[f.parentId]?.children.push(map[f.id]);
      } else {
        tree.push(map[f.id]);
      }
    });

    // Step 3: Sort recursively by priority
    function sortTree(nodes) {
      nodes.sort((a, b) => a.priority - b.priority);
      nodes.forEach((n) => sortTree(n.children));
    }

    sortTree(tree);

    return tree;
  }

  async calculateFormPercentagesB(tree, studentId, createdBy) {
    const percentageMap: Record<string, number> = {};
    const tables = new Set<string>();

    function collectTables(node) {
      if (node.tableName) tables.add(node.tableName);
      node.children?.forEach(collectTables);
    }

    tree.forEach(collectTables);
    const tableList = [...tables];

    // SINGLE UNION QUERY
    if (tableList.length) {
      const unionQuery = tableList
        .map(
          (table) => `
        SELECT '${table}' AS tableName,
               COALESCE(AVG(percentage),0) AS percentage
        FROM \`${table}\`
        WHERE studentId=? AND createdBy=?
      `,
        )
        .join(' UNION ALL ');

      const params = tableList.flatMap(() => [studentId, createdBy]);
      const results = await this.connection.query(unionQuery, params);

      results.forEach((row: any) => {
        percentageMap[row.tableName] = Number(row.percentage) || 0;
      });
    }

    // TREE CALCULATION

    function calculate(node) {
      // leaf node
      if (node.tableName) {
        node.percentage = percentageMap[node.tableName] ?? 0;
        return {
          sum: node.percentage,
          count: 1,
        };
      }

      let sum = 0;
      let count = 0;

      node.children?.forEach((child) => {
        const res = calculate(child);
        sum += res.sum;
        count += res.count;
      });

      node.percentage = count ? Number((sum / count).toFixed(2)) : 0;

      return { sum, count };
    }
    tree.forEach(calculate);

    // ✅ FLOAT OVERALL %
    const totalForms = tableList.length;
    let totalSum = 0;

    Object.values(percentageMap).forEach((v) => (totalSum += v));

    const overallPercentage = totalForms
      ? Number((totalSum / totalForms).toFixed(2))
      : 0;

    return {
      overallPercentage,
      // totalForms,
      tree,
    };
  }

  async calculateFormPercentages(tree, studentId, createdBy) {
    const percentageMap: Record<string, number> = {};
    const tables = new Set<string>();

    // 🔹 Collect all table names
    function collectTables(node) {
      if (node.tableName) tables.add(node.tableName);
      node.children?.forEach(collectTables);
    }

    tree.forEach(collectTables);
    const tableList = [...tables];

    // 🔹 SINGLE UNION QUERY (WITH ROUND FIX)
    if (tableList.length) {
      const unionQuery = tableList
        .map(
          (table) => `
        SELECT '${table}' AS tableName,
               ROUND(COALESCE(AVG(percentage),0), 2) AS percentage
        FROM \`${table}\`
        WHERE studentId=? AND createdBy=?
      `,
        )
        .join(' UNION ALL ');

      const params = tableList.flatMap(() => [studentId, createdBy]);
      const results = await this.connection.query(unionQuery, params);

      results.forEach((row: any) => {
        percentageMap[row.tableName] = Number(
          (Number(row.percentage) || 0).toFixed(2),
        );
      });
    }

    // 🔹 TREE CALCULATION (CHILD BASED ONLY)
    function calculate(node) {
      // ✅ Leaf node
      if (node.tableName) {
        node.percentage = Number(
          (percentageMap[node.tableName] ?? 0).toFixed(2),
        );
        return node.percentage;
      }

      // ✅ Parent node → average of DIRECT children ONLY
      let sum = 0;
      let count = 0;

      node.children?.forEach((child) => {
        const childPercentage = calculate(child);
        sum += childPercentage;
        count++;
      });

      node.percentage = count ? Number((sum / count).toFixed(2)) : 0;

      return node.percentage;
    }

    tree.forEach(calculate);

    // 🔹 OVERALL (ONLY ROOT LEVEL NODES)
    let total = 0;
    let count = 0;

    tree.forEach((node) => {
      total += node.percentage;
      count++;
    });

    const overallPercentage = count ? Number((total / count).toFixed(2)) : 0;

    return {
      overallPercentage,
      tree,
    };
  }

  // UPSERT
  async upsert(dto: UpsertCpChildInformationDto, userId: number) {
    try {
      let record = await this.cpChildInformationRepository.findOne({
        where: { studentId: dto.studentId },
      });

      // UPDATE
      if (record) {
        Object.assign(record, dto);
        record.updatedBy = userId;

        record = await this.cpChildInformationRepository.save(record);

        return {
          success: true,
          message: 'Child Information Updated Successfully',
          data: record,
        };
      }

      // CREATE
      record = this.cpChildInformationRepository.create({
        ...dto,
        createdBy: userId,
        updatedBy: userId,
      });

      record = await this.cpChildInformationRepository.save(record);

      return {
        success: true,
        message: 'Child Information Created Successfully',
        data: record,
      };
    } catch (error) {
      throw new InternalServerErrorException(error.message);
    }
  }

  // GET BY STUDENT ID
  async findByStudentId(studentId: number) {
    try {
      // const record = await this.cpChildInformationRepository.findOne({
      //   where: { studentId },
      //   relations: ['student', 'createdByUser', 'updatedByUser'],
      // });

      const record = await this.studentRepository
        .createQueryBuilder('s')
        .leftJoinAndSelect('s.cpChildInformation', 'cp') // relation required
        .leftJoinAndSelect('cp.createdByUser', 'createdByUser')
        .leftJoinAndSelect('cp.updatedByUser', 'updatedByUser')
        .leftJoinAndSelect('s.language', 'language')
        //.leftJoinAndSelect('s.cpChildInformation', 'cp') // relation required
        .where('s.id = :studentId', { studentId })
        .getOne();

      if (!record) {
        return {
          success: false,
          message: 'Child Information not found',
          data: null,
        };
      }
      // // Flatten response
      // const flatData = {
      //   id: record.id,

      //   // Child Information fields
      //   referredBy: record.referredBy,
      //   dateOfVisit: record.dateOfVisit,
      //   informantNameRelationship: record.informantNameRelationship,
      //   reliabilityOfInformant: record.reliabilityOfInformant,
      //   chiefComplaints: record.chiefComplaints,
      //   ageWhenProblemRecognized: record.ageWhenProblemRecognized,
      //   onset: record.onset,
      //   course: record.course,
      //   progress: record.progress,
      //   predisposingFactors: record.predisposingFactors,
      //   precipitatingFactors: record.precipitatingFactors,
      //   perpetuatingFactors: record.perpetuatingFactors,

      //   // Student fields
      //   studentId: record.student?.id,
      //   studentName: record.student?.name,
      //   gender: record.student?.gender,
      //   dob: record.student?.dob,
      //   fatherName: record.student?.fatherName,
      //   motherName: record.student?.motherName,
      //   fatherOccupation: record.student?.fatherOccupation,
      //   motherOccupation: record.student?.motherOccupation,
      //   schoolName: record.student?.schoolName,

      //   // Created By
      //   createdBy: record.createdByUser?.id,
      //   createdByName: record.createdByUser
      //     ? `${record.createdByUser.firstName} ${record.createdByUser.lastName}`
      //     : null,

      //   // Updated By
      //   updatedBy: record.updatedByUser?.id,
      //   updatedByName: record.updatedByUser
      //     ? `${record.updatedByUser.firstName} ${record.updatedByUser.lastName}`
      //     : null,

      //   createdAt: record.createdAt,
      //   updatedAt: record.updatedAt,
      // };

      // Flatten response
      const flatData = {
        id: record?.id ?? null,

        // ✅ Child Information
        referredBy: record?.cpChildInformation?.referredBy ?? null,
        dateOfVisit: record?.cpChildInformation?.dateOfVisit ?? null,
        informantNameRelationship:
          record?.cpChildInformation?.informantNameRelationship ?? null,
        reliabilityOfInformant:
          record?.cpChildInformation?.reliabilityOfInformant ?? null,
        chiefComplaints: record?.cpChildInformation?.chiefComplaints ?? null,
        ageWhenProblemRecognized:
          record?.cpChildInformation?.ageWhenProblemRecognized ?? null,
        onset: record?.cpChildInformation?.onset ?? null,
        course: record?.cpChildInformation?.course ?? null,
        progress: record?.cpChildInformation?.progress ?? null,
        predisposingFactors:
          record?.cpChildInformation?.predisposingFactors ?? null,
        precipitatingFactors:
          record?.cpChildInformation?.precipitatingFactors ?? null,
        perpetuatingFactors:
          record?.cpChildInformation?.perpetuatingFactors ?? null,
        // address: record?.cpChildInformation?.address ?? null,
        address: record?.address ?? null,
        contact: record?.cpChildInformation?.contact ?? null,
        fatherQualification:
          record?.cpChildInformation?.fatherQualification ?? null,
        motherQualification:
          record?.cpChildInformation?.motherQualification ?? null,
        // languageSpoken: record?.cpChildInformation?.languageSpoken ?? null,
        languageSpoken: record?.language?.name ?? null,
        // ✅ Student fields (FIXED)
        studentId: record?.id ?? null,
        studentName: record?.name ?? null,
        gender: record?.gender ?? null,
        dob: record?.dob ?? null,
        fatherName: record?.fatherName ?? null,
        motherName: record?.motherName ?? null,
        fatherOccupation: record?.fatherOccupation ?? null,
        motherOccupation: record?.motherOccupation ?? null,
        schoolName: record?.schoolName ?? null,
        //
        briefHistory: record?.cpChildInformation?.briefHistory ?? null,

        // ✅ Created By
        createdBy: record?.cpChildInformation?.createdByUser?.id ?? null,
        createdByName: record?.cpChildInformation?.createdByUser
          ? `${record.cpChildInformation.createdByUser.firstName || ''} ${
              record.cpChildInformation.createdByUser.lastName || ''
            }`.trim()
          : null,

        // ✅ Updated By
        updatedBy: record?.cpChildInformation?.updatedByUser?.id ?? null,
        updatedByName: record?.cpChildInformation?.updatedByUser
          ? `${record.cpChildInformation.updatedByUser.firstName || ''} ${
              record.cpChildInformation.updatedByUser.lastName || ''
            }`.trim()
          : null,

        createdAt: record?.cpChildInformation?.createdAt ?? null,
        updatedAt: record?.cpChildInformation?.updatedAt ?? null,
      };
      return {
        success: true,
        message: 'Success',
        data: flatData,
      };
    } catch (error) {
      throw new InternalServerErrorException({
        success: false,
        message: 'Failed to fetch Child Information',
        error: error.message,
      });
    }
  }

  async formByStudentId(userId: number, studentId: number, formId: number) {
    try {
      const table = await this.formMasterRepository.findOne({
        where: { id: formId.toString() },
      });
      if (!table) {
        throw new HttpException('No form Found', HttpStatus.BAD_REQUEST);
      }

      const tableData = await this.connection.query(
        `select * from ${table.tableName} where studentId = ${studentId} and createdBy = ${userId}`,
      );
      return tableData;
    } catch (err) {
      if (err.status) throw err;
      if (err.response) {
        throw new HttpException(err.response.data.error, err.response.status);
      }
      throw new HttpException(err, HttpStatus.BAD_REQUEST);
    }
  }

  // Steps Form Insert Start

  protected async baseUpsert(
    repository: Repository<any>,
    dto: any,
    loginUserId: number,
  ) {
    try {
      if (!dto?.studentId) {
        throw new BadRequestException('studentId is required');
      }

      let record = await repository.findOne({
        where: {
          studentId: dto.studentId,
          createdBy: loginUserId,
        },
      });

      let operation: 'CREATED' | 'UPDATED';

      // UPDATE
      if (record) {
        Object.assign(record, dto);
        record.updatedBy = loginUserId;

        record = await repository.save(record);
        operation = 'UPDATED';
      } else {
        // CREATE
        record = repository.create({
          ...dto,
          createdBy: loginUserId,
          updatedBy: loginUserId,
          status: 1,
        });

        record = await repository.save(record);
        operation = 'CREATED';
      }

      return {
        operation,
        data: record,
      };
    } catch (error) {
      console.error('BaseUpsert Error:', error);
      throw new InternalServerErrorException(
        error?.message || 'Internal Server Error',
      );
    }
  }
  async upsertPerenatalbk(
    dto: UpsertCpsPerenatalBirthHistoryDto,
    loginUserId: number,
  ) {
    try {
      if (!dto.studentId) {
        throw new BadRequestException('studentId is required');
      }
      // Check existing record for same student + same creator
      let record = await this.cpsPerenatalBirthHistoryRepository.findOne({
        where: {
          studentId: dto.studentId,
          createdBy: loginUserId,
        },
      });

      if (record) {
        // UPDATE
        Object.assign(record, dto);
        record.updatedBy = loginUserId;

        record = await this.cpsPerenatalBirthHistoryRepository.save(record);

        return {
          success: true,
          message: 'Perinatal Birth History Updated Successfully',
          data: record,
        };
      }

      // CREATE
      record = this.cpsPerenatalBirthHistoryRepository.create({
        ...dto,
        createdBy: loginUserId,
        updatedBy: loginUserId,
      });

      record = await this.cpsPerenatalBirthHistoryRepository.save(record);

      return {
        success: true,
        message: 'Perinatal Birth History Created Successfully',
        data: record,
      };
    } catch (error) {
      throw new InternalServerErrorException(error.message);
    }
  }

  async upsertPerenatal(
    dto: UpsertCpsPerenatalBirthHistoryDto,
    loginUserId: number,
  ) {
    return this.baseUpsert(
      this.cpsPerenatalBirthHistoryRepository,
      dto,
      loginUserId,
    );
  }

  async upsertNeonatal(dto: UpsertCpsNeonatalHistoryDto, loginUserId: number) {
    return this.baseUpsert(this.cpsNeonatalHistoryRepository, dto, loginUserId);
  }

  async upsertPostNatal(
    dto: UpsertCpsPostNatalHistoryDto,
    loginUserId: number,
  ) {
    return this.baseUpsert(
      this.cpsPostNatalHistoryRepository,
      dto,
      loginUserId,
    );
  }

  async upsertGrossMotor(dto: UpsertCpsGrossMotorDto, loginUserId: number) {
    return this.baseUpsert(this.cpsGrossMotorRepository, dto, loginUserId);
  }

  async upsertFineMotorCognition(
    dto: UpsertCpsFineMotorCognitionDto,
    loginUserId: number,
  ) {
    return this.baseUpsert(
      this.cpsFineMotorCognitionRepository,
      dto,
      loginUserId,
    );
  }

  // Home Environment f

  async upsertHomeEnvironment(dto: UpsertHomeDto, loginUserId: number) {
    return this.baseUpsert(this.cpsHomeEnvironmentRepository, dto, loginUserId);
  }

  async upsertLanguage(dto: UpsertCpsLanguageDto, loginUserId: number) {
    return this.baseUpsert(this.cpsLanguageRepository, dto, loginUserId);
  }

  async upsertSocialDevelopment(
    dto: UpsertCpsSocialDevelopmentDto,
    loginUserId: number,
  ) {
    return this.baseUpsert(
      this.cpsSocialDevelopmentRepository,
      dto,
      loginUserId,
    );
  }
  async upsertSelfHelp(dto: UpsertCpsSelfHelpDto, loginUserId: number) {
    return this.baseUpsert(this.cpsSelfHelpRepository, dto, loginUserId);
  }

  async upsertMedicalHistory(
    dto: UpsertCpsMedicalHistoryDto,
    loginUserId: number,
  ) {
    return this.baseUpsert(this.cpsMedicalHistoryRepository, dto, loginUserId);
  }

  async upsertFamilyHistory(
    dto: UpsertCpsFamilyHistoryDto,
    loginUserId: number,
  ) {
    try {
      // Validate base64
      validateBase64Images(dto.familyGenogram, genogram);

      return this.baseUpsert(this.cpsFamilyHistoryRepository, dto, loginUserId);
    } catch (err: any) {
      if (err.status) throw err;
      throw new HttpException(err.message || err, HttpStatus.BAD_REQUEST);
    }
  }

  async upsertSocialEnvironmentalHistory(
    dto: UpsertCpsSocialEnvironmentalHistoryDto,
    loginUserId: number,
  ) {
    return this.baseUpsert(
      this.cpsSocialEnvironmentalHistoryRepository,
      dto,
      loginUserId,
    );
  }

  async upsertScholasticHistory(
    dto: UpsertCpsScholasticHistoryDto,
    loginUserId: number,
  ) {
    return this.baseUpsert(
      this.cpsScholasticHistoryRepository,
      dto,
      loginUserId,
    );
  }

  async upsertPlayHistory(dto: UpsertCpsPlayHistoryDto, loginUserId: number) {
    return this.baseUpsert(this.cpsPlayHistoryRepository, dto, loginUserId);
  }

  async upsertGeneralObservation(
    dto: UpsertCpsGeneralObservationDto,
    loginUserId: number,
  ) {
    return this.baseUpsert(
      this.cpsGeneralObservationRepository,
      dto,
      loginUserId,
    );
  }

  async upsertDiagnosis(dto: UpsertCpsDiagnosisDto, loginUserId: number) {
    const queryRunner =
      this.cpsDiagnosisRepository.manager.connection.createQueryRunner();

    await queryRunner.connect();
    await queryRunner.startTransaction();

    try {
      // 1️⃣ Diagnosis save
      const diagnosis = await this.baseUpsert(
        queryRunner.manager.getRepository(CpsDiagnosis),
        dto,
        loginUserId,
      );

      // 2️⃣ Slot Booking update
      await queryRunner.manager.update(
        SlotBookingMaster,
        {
          student: { id: dto.studentId },
          user: { id: loginUserId },
          sessionType: 1,
        },
        {
          status: '1',
        },
      );

      // 3️⃣ Transfer Mapping update
      await queryRunner.manager.update(
        TransferMapping,
        {
          student: { id: dto.studentId },
          toUser: { id: loginUserId },
          finalSubmit: '0',
        },
        {
          status: '1',
          finalSubmit: '1',
        },
      );

      await queryRunner.commitTransaction();

      return diagnosis;
    } catch (error) {
      await queryRunner.rollbackTransaction();
      throw new InternalServerErrorException(error.message);
    } finally {
      await queryRunner.release();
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
        .innerJoin(EducatorMaster, 'em', 'em.createdBy=um.createdBy')
        .innerJoin(CenterMaster, 'cm', 'cm.userid = em.createdBy')
        .select([
          'um.id as userId',
          'em.name as name',
          'um.createdAt as dateTime',
          'cm.name as center',
          'cm.address as state',
        ])
        .where('um.id=:userId', { userId })
        .andWhere('DATE(em.createdAt) = :today', { today })
        .orderBy('um.id', 'DESC')
        .limit(1)
        .getRawOne();

      // ================= YESTERDAY NEW USER ADDED DATA =================
      const yesterdayUserData = await this.userRepository
        .createQueryBuilder('um')
        .innerJoin(EducatorMaster, 'em', 'em.createdBy=um.createdBy')
        .innerJoin(CenterMaster, 'cm', 'cm.userid = em.createdBy')
        .select([
          'um.id as userId',
          'em.name as name',
          'um.createdAt as dateTime',
          'cm.name as center',
          'cm.address as state',
        ])
        .where('um.id=:userId', { userId })
        .andWhere('DATE(em.createdAt) = :yesterday', { yesterday })
        .orderBy('um.id', 'DESC')
        .limit(1)
        .getRawOne();

      // ================= TODAY STUDENT CASE ASSIGN DATA =================
      const todayStudentCaseAssignData = await this.transferMappingRepository
        .createQueryBuilder('tm')
        .innerJoin(EducatorMaster, 'em', 'tm.toId=em.userid')
        .innerJoin(Student, 'sm', 'tm.studentId=sm.id')
        .innerJoin(UserMaster, 'um', 'tm.createdBy=um.id')
        .select([
          'tm.studentId as studentId',
          'sm.name as studentName',
          'tm.toId as userId',
          'em.name as userName',
          'tm.createdAt as dateTime',
        ])
        .where('DATE(tm.createdAt) = :today', { today })
        .andWhere('(tm.toId = :userId OR tm.fromId = :userId)', { userId })
        .orderBy('tm.id', 'DESC')
        .limit(1)
        .getRawOne();

      // ================= YESTERDAY STUDENT CASE ASSIGN DATA =================
      const yesterdayStudentCaseAssignData =
        await this.transferMappingRepository
          .createQueryBuilder('tm')
          .innerJoin(EducatorMaster, 'em', 'tm.toId=em.userid')
          .innerJoin(Student, 'sm', 'tm.studentId=sm.id')
          .innerJoin(UserMaster, 'um', 'tm.createdBy=um.id')
          .select([
            'tm.studentId as studentId',
            'sm.name as studentName',
            'tm.toId as userId',
            'em.name as userName',
            'tm.createdAt as dateTime',
          ])
          .where('DATE(tm.createdAt) = :yesterdayDate', { yesterdayDate })
          .andWhere('(tm.toId = :userId OR tm.fromId = :userId)', { userId })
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

      // ================= FINAL RESPONSE =================
      return [
        {
          today: {
            newUserAdded: attachUserSpecialization(todayUserData),
            studentCaseAssigned: attachUserSpecialization(
              todayStudentCaseAssignData,
            ),
          },
          yesterday: {
            newUserAdded: attachUserSpecialization(yesterdayUserData),
            studentCaseAssigned: attachUserSpecialization(
              yesterdayStudentCaseAssignData,
            ),
          },
        },
      ];
    } catch (err) {
      if (err.status) throw err;
      if (err.response) {
        throw new HttpException(err.response.data.error, err.response.status);
      }
      throw new HttpException(err, HttpStatus.NOT_FOUND);
    }
  }

  async mapStudentToTherapists(
    studentId: number,
    assignments: { toId: number; toSpecializationId: number }[],
    loginUserId: number,
    loginUserSpecializationId: number,
  ) {
    const specializations = assignments.map((a) => a.toSpecializationId);

    if (new Set(specializations).size !== specializations.length) {
      throw new BadRequestException(
        'Only one therapist per specialization can be assigned',
      );
    }
    const queryRunner = this.dataSource.createQueryRunner();

    await queryRunner.connect();
    await queryRunner.startTransaction();

    try {
      const student = await this.studentRepository.findOne({
        where: { id: String(studentId) },
      });

      if (!student) {
        throw new BadRequestException('Student not found');
      }

      const results = [];
      const mappingsToSave: TransferMapping[] = [];
      const slotBookingsToSave: SlotBookingMaster[] = [];

      for (const assignment of assignments) {
        const toUser = await this.userRepository.findOne({
          where: { id: String(assignment.toId) },
        });

        if (!toUser) {
          results.push({
            toUserId: assignment.toId,
            success: false,
            message: 'Therapist not found',
          });
          continue;
        }

        const existingMapping = await this.transferMappingRepository.findOne({
          where: {
            student: { id: studentId } as any,
            fromUser: { id: loginUserId } as any,
            toUser: { id: assignment.toId } as any,
          },
        });

        if (existingMapping) {
          results.push({
            toUserId: assignment.toId,
            success: false,
            message: 'Mapping already exists',
          });
          continue;
        }

        /* ---------------- Transfer Mapping ---------------- */

        const mapping = this.transferMappingRepository.create({
          student: student,
          fromUser: { id: loginUserId } as any,
          toUser: toUser,
          createdBy: { id: loginUserId } as any,
          status: '0',
          fromSpecializationId: loginUserSpecializationId,
          toSpecializationId: assignment.toSpecializationId,
        });

        mappingsToSave.push(mapping);

        /* ---------------- Slot Booking ---------------- */

        const slotBooking = this.slotBookingMasterRepository.create({
          slot: null,
          user: toUser,
          student: student,
          notes: '',
          goal: '',
          subGoal: '',
          status: '0',
          createdBy: { id: loginUserId } as any,
          fromSpecializationId: loginUserSpecializationId,
          toSpecializationId: assignment.toSpecializationId,
        });

        slotBookingsToSave.push(slotBooking);

        results.push({
          toUserId: assignment.toId,
          success: true,
        });
      }

      if (mappingsToSave.length) {
        await queryRunner.manager.save(TransferMapping, mappingsToSave);
      }

      if (slotBookingsToSave.length) {
        await queryRunner.manager.save(SlotBookingMaster, slotBookingsToSave);
      }

      await queryRunner.commitTransaction();

      return {
        success: true,
        message: 'Student mapped successfully',
        data: results,
      };
    } catch (error: any) {
      await queryRunner.rollbackTransaction();

      console.error('Mapping Error:', error);

      throw new InternalServerErrorException(
        error?.message || 'Failed to map student',
      );
    } finally {
      await queryRunner.release();
    }
  }

  async getInterventions(
    page = 1,
    limit = 10,
    search?: string,
    status?: string,
    userId?: number,
  ) {
    const skip = (page - 1) * limit;

    const query = this.slotBookingMasterRepository
      .createQueryBuilder('slotBooking')
      .leftJoinAndSelect('slotBooking.student', 'student')
      .leftJoinAndSelect('slotBooking.user', 'user')
      .leftJoin('userspecializationmapping', 'usm', 'usm.userId = user.id')
      .leftJoin(
        'specializationmaster',
        'spec',
        'spec.id = usm.specializationId',
      )
      .leftJoin('educatormaster', 'e', 'e.userId = slotBooking.userId')
      .leftJoin(
        'slottimemaster',
        'slotTime',
        'slotTime.id = slotBooking.slotId',
      );

    if (search) {
      query.andWhere(
        `(student.name LIKE :search OR student.id LIKE :search 
      OR student.id LIKE :search
      OR user.firstName LIKE :search
      OR user.lastName LIKE :search)`,
        {
          search: `%${search}%`,
        },
      );
    }

    if (status) {
      query.andWhere('slotBooking.status = :status', { status });
    }

    if (userId) {
      query.andWhere(
        'slotBooking.createdBy = :userId AND slotBooking.toSpecializationId != :toSpecializationId',
        { userId, toSpecializationId: 1 },
      );
    }

    const rawData = await query
      .select([
        'slotBooking.id AS bookingId',
        'student.id AS studentId',
        'student.name AS studentName',
        'student.dob AS dob',
        'student.gender AS gender',
        'user.id AS userId',
        'e.name AS name',
        'slotBooking.bookingDate AS slotDate',
        'slotBooking.status AS slotStatus',
        'slotTime.startTime AS startTime',
        'slotTime.endTime AS endTime',
        'spec.name AS specializationName',
      ])
      .getRawMany();

    // ----------------- Group specializations -----------------
    const grouped: Record<number, any> = {};
    rawData.forEach((item) => {
      if (!grouped[item.bookingId]) {
        grouped[item.bookingId] = {
          studentId: item.studentId,
          name: item.studentName,
          age: this.calculateAge(item.dob),
          gender: item.gender,
          user: {
            id: item.userId,
            name: item.name,
            specializations: item.specializationName
              ? [item.specializationName]
              : [],
          },
          slotDate: item.slotDate,
          startTime: item.startTime ?? null,
          endTime: item.endTime ?? null,
          slotStatus: item.slotStatus,
        };
      } else if (item.specializationName) {
        grouped[item.bookingId].user.specializations.push(
          item.specializationName,
        );
      }
    });

    const allGrouped = Object.values(grouped);

    const paginated = allGrouped.slice(skip, skip + limit);

    return {
      success: true,
      page,
      limit,
      total: allGrouped.length,
      data: paginated,
    };
  }

  calculateAge(dob: string | Date) {
    const birthDate = new Date(dob);
    const today = new Date();
    let age = today.getFullYear() - birthDate.getFullYear();
    const m = today.getMonth() - birthDate.getMonth();
    if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
      age--;
    }
    return age;
  }

  async getSpecialistList(loginUserId: number, search?: string) {
    try {
      const createUserId = await this.userSpecializationMappingRepository.find({
        where: { user: { id: loginUserId.toString() } },
        relations: ['createdBy'], // ✅ load relation
      });
      loginUserId = Number(createUserId[0]?.createdBy?.id);
      const query = this.userRepository
        .createQueryBuilder('user')
        .leftJoin('rolemaster', 'role', 'role.id = user.roleId')
        .innerJoin(
          'userspecializationmapping',
          'usm',
          'usm.userId = user.id AND usm.createdBy = :loginUserId',
          { loginUserId },
        )
        .leftJoin(
          'specializationmaster',
          'spec',
          'spec.id = usm.specializationId',
        )
        .leftJoin('educatormaster', 'e', 'e.userId = user.id')
        .leftJoin('slotbookingmaster', 'sb', 'sb.userId = user.id')
        // .where('user.roleId NOT IN (:...excludedRoles)', {
        //   excludedRoles: [1, 2],
        // })
        .andWhere('usm.specializationId NOT IN (:...ids)', {
          ids: [1, 7, 8], // 1=>Clinical Pschy,7=> Center Admin, 8=> Super Admin
        });

      // SEARCH (name + specialization)
      if (search) {
        query.andWhere(
          `(LOWER(spec.name) LIKE :search
      OR LOWER(e.name) LIKE :search)`,
          { search: `%${search.toLowerCase()}%` },
        );
      }

      const rawData = await query
        .select([
          'user.id AS userId',
          'e.name as name',
          'role.name AS roleName',
          `GROUP_CONCAT(DISTINCT CONCAT(spec.id, ':', spec.name)) AS specializations`,
          'COUNT(DISTINCT sb.studentId) AS studentCount',
        ])
        .groupBy('user.id')
        .addGroupBy('role.name')
        .getRawMany();

      const finalData = rawData.map((item) => ({
        userId: item.userId,
        name: item.name || null,
        role: item.roleName,
        specializations: item.specializations
          ? item.specializations.split(',').map((sp: string) => {
              const [id, name] = sp.split(':');
              return {
                specializationId: Number(id),
                specialization: name,
              };
            })
          : [],
        studentsAssigned: Number(item.studentCount) || 0,
      }));

      return {
        success: true,
        data: finalData,
      };
    } catch (error: any) {
      throw new InternalServerErrorException(error.message);
    }
  }

  // GET Therapist Form List
  async formListTherapist(
    userId: number,
    studentId: number,
    specializationId: number,
  ) {
    try {
      const forms = await this.formMasterRepository
        .createQueryBuilder('fm')
        .leftJoin(
          'formsteptracking',
          'fst',
          'fst.formId = fm.id AND fst.studentId = :studentId AND fst.createdBy = :createdBy',
          {
            studentId,
            createdBy: userId,
          },
        )
        .where('fm.specializationId = :specializationId', { specializationId })
        .andWhere('fm.parentId IS NULL')
        .select([
          'fm.id AS id',
          'fm.name AS name',
          'fm.tableName AS tableName',
          'fm.priority AS priority',
          'fm.parentId AS parentId',
        ])
        .addSelect(
          //   'CASE WHEN fst.id IS NULL THEN false ELSE true END', // for sanyam
          'CASE WHEN fst.id IS NULL THEN "0" ELSE "1" END',
          'isSelected',
        )
        .orderBy('fm.priority', 'ASC')
        .getRawMany();

      return forms;
    } catch (err) {
      if (err.status) throw err;
      if (err.response) {
        throw new HttpException(err.response.data.error, err.response.status);
      }
      throw new HttpException(err, HttpStatus.BAD_REQUEST);
    }
  }

  async selectMultipleForms(
    userId: number,
    studentId: number,
    formIds: { id: number }[],
  ) {
    try {
      const ids = formIds.map((f) => Number(f.id));

      // Get already saved forms
      const existingForms = await this.formStepTrackingRepository
        .createQueryBuilder('fst')
        .leftJoin('fst.form', 'fm')
        .select(['fst.id as id', 'fm.id as formId'])
        .where('fst.studentId = :studentId', { studentId })
        .andWhere('fst.createdBy = :createdBy', { createdBy: userId })
        .getRawMany();

      const existingIds = existingForms.map((f: any) => Number(f.formId));

      // Forms to insert
      const insertIds = ids.filter((id) => !existingIds.includes(id));

      // Forms to delete
      const deleteIds = existingIds.filter((id) => !ids.includes(id));

      // INSERT new forms
      if (insertIds.length) {
        const newForms = insertIds.map((formId) =>
          this.formStepTrackingRepository.create({
            form: { id: formId.toString() },
            student: { id: studentId.toString() },
            createdBy: { id: userId.toString() },
          }),
        );

        await this.formStepTrackingRepository.save(newForms);
      }

      // DELETE unselected forms
      if (deleteIds.length) {
        await this.formStepTrackingRepository
          .createQueryBuilder()
          .delete()
          .from('formsteptracking')
          .where('studentId = :studentId', { studentId })
          .andWhere('createdBy = :createdBy', { createdBy: userId })
          .andWhere('formId IN (:...deleteIds)', { deleteIds })
          .execute();
      }

      return {
        message: 'Forms updated successfully',
        inserted: insertIds.length,
        deleted: deleteIds.length,
      };
    } catch (err) {
      if (err.status) throw err;
      if (err.response) {
        throw new HttpException(err.response.data.error, err.response.status);
      }
      throw new HttpException(err, HttpStatus.BAD_REQUEST);
    }
  }

  async selectFormsListTherapist(userId: number, studentId: string) {
    try {
      // Get already saved forms
      const existingForms = await this.formStepTrackingRepository
        .createQueryBuilder('fst')
        .leftJoin('fst.form', 'fm')
        .select(['fst.id as id', 'fm.id as formId'])
        .where('fst.studentId = :studentId', { studentId })
        .andWhere('fst.createdBy = :createdBy', { createdBy: userId })
        .getRawMany();

      const existingIds = existingForms.map((f: any) => Number(f.formId));
      if (!existingIds.length) {
        throw new HttpException('No Form Selected', HttpStatus.BAD_REQUEST);
      }
      const forms = await this.connection.query(
        `
              WITH RECURSIVE form_tree AS (
                  SELECT id, createdAt, updatedAt, name, tableName, parentId, priority
                  FROM formmaster
                  WHERE id IN (?)

                  UNION ALL

                  SELECT fm.id, fm.createdAt, fm.updatedAt, fm.name, fm.tableName, fm.parentId, fm.priority
                  FROM formmaster fm
                  INNER JOIN form_tree ft ON fm.parentId = ft.id
              )
              SELECT * FROM form_tree WHERE priority > 0
              ORDER BY priority
              `,
        [existingIds],
      );
      const formTransformData = this.groupFormsList(forms);
      const result = await this.calculateFormPercentages(
        formTransformData, // your JSON tree
        studentId,
        userId,
      );
      return result;
    } catch (err) {
      if (err.status) throw err;
      if (err.response) {
        throw new HttpException(err.response.data.error, err.response.status);
      }
      throw new HttpException(err, HttpStatus.BAD_REQUEST);
    }
  }
  async assignCaseManager(dto: AssignCaseManagerDto, loginUserId: number) {
    const queryRunner = this.connection.createQueryRunner();

    await queryRunner.connect();
    await queryRunner.startTransaction();

    try {
      // Find current active mapping
      const currentMapping = await queryRunner.manager.findOne(
        StudentCaseManagerMapping,
        {
          where: { student: { id: String(dto.studentId) }, status: 1 },
        },
      );

      // Deactivate current mapping if exists
      if (currentMapping) {
        currentMapping.status = 0;
        await queryRunner.manager.save(currentMapping);
      }

      // Create new mapping
      const newMapping = new StudentCaseManagerMapping();
      newMapping.student = { id: dto.studentId } as any;
      newMapping.caseManager = { id: dto.caseManagerId } as any;
      newMapping.assignedBy = { id: loginUserId } as any;
      newMapping.status = 1;
      await queryRunner.manager.save(newMapping);

      // Update student record
      await queryRunner.manager.update(
        Student,
        { id: String(dto.studentId) },
        { caseManager: { id: String(dto.caseManagerId) } as any }
      );

      await queryRunner.commitTransaction();

      return {
        message: 'Case manager assigned successfully',
        success: true,
      };
    } catch (error) {
      await queryRunner.rollbackTransaction();
      throw new InternalServerErrorException(
        error.message || 'Failed to assign case manager',
      );
    } finally {
      await queryRunner.release();
    }
  }
}
