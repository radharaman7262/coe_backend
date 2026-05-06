import {
  BadRequestException,
  HttpException,
  HttpStatus,
  Injectable,
  InternalServerErrorException,
} from '@nestjs/common';
import { CreateOtDto } from './dto/create-ot.dto';
import { UpdateOtDto } from './dto/update-ot.dto';
import { Repository, Connection } from 'typeorm';
import { OtChiefComplaintsObservations } from './entities/ot-chief-complaints-observations.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { UpsertOtChiefComplaintsObservationsDto } from './dto/upsert-ot-chief-complaints-observations.dto';
import { OtChiefComplaintDetailAnalysis } from './entities/ot-chief-complaint-detail-analysis.entity';
import { UpsertOtChiefComplaintDetailAnalysisDto } from './dto/upsert-ot-chief-complaint-detail-analysis.dto';
import { OtGrossMotorSkills } from './entities/ot-gross-motor-skills.entity';
import { UpsertOtGrossMotorSkillsDto } from './dto/upsert-ot-gross-motor-skills.dto';
import { OtMuscleTone } from './entities/ot-muscle-tone.entity';
import { UpsertOtMuscleToneDto } from './dto/upsert-ot-muscle-tone.dto';
import { OtMuscleStrength } from './entities/ot-muscle-strength.entity';
import { UpsertOtMuscleStrengthDto } from './dto/upsert-ot-muscle-strength.dto';
import { OtRom } from './entities/ot-rom.entity';
import { UpsertOtRomDto } from './dto/upsert-ot-rom.dto';
import { UpsertOtBalanceDto } from './dto/upsert-ot-balance.dto';
import { OtBalance } from './entities/ot-balance.entity';
import { OtSpeedAgility } from './entities/ot-speed-agility.entity';
import { UpsertOtSpeedAgilityDto } from './dto/upsert-ot-speed-agility.dto';
import {
  SlotBookingMaster,
  SlotGoalMapping,
  SlotTimeMaster,
  TransferMapping,
} from '../slots/entities/slot.entity';
import { Student } from '../students/entities/student.entity';
import { Goals } from '../clinical-psychologist/entities/goals.entity';
import {
  UserMaster,
  UserSpecializationMapping,
} from '../users/entities/user.entity';
import { OtEndurance } from './entities/ot-endurance.entity';
import { UpsertOtEnduranceDto } from './dto/upsert-ot-endurance.dto';
import { OtReflexes } from './entities/ot-reflexes.entity';
import { UpsertOtReflexesDto } from './dto/upsert-ot-reflexes.dto';
import { OtFineMotorSkills } from './entities/ot-fine-motor-skills.entity';
import { UpsertOtFineMotorSkillsDto } from './dto/upsert-ot-fine-motor-skills.dto';
import { OtGraspDevelopment } from './entities/ot-grasp-development.entity';
import { UpsertOtGraspDevelopmentDto } from './dto/upsert-ot-grasp-development.dto';
import { OtInHandManipulation } from './entities/ot-in-hand-manipulation.entity';
import { UpsertOtInHandManipulationDto } from './dto/upsert-ot-in-hand-manipulation.dto';
import { UpsertOtCoordinationDto } from './dto/upsert-ot-coordination.dto';
import { OtCoordination } from './entities/ot-coordination.entity';
import { OtNonEquilibriumTests } from './entities/ot-non-equilibrium-tests.entity';
import { UpsertOtNonEquilibriumTestsDto } from './dto/upsert-ot-non-equilibrium-tests.dto';
import { OtEquilibriumTests } from './entities/ot-equilibrium-tests.entity';
import { UpsertOtEquilibriumTestsDto } from './dto/upsert-ot-equilibrium-tests.dto';
import { UpsertOtSensoryProcessingDto } from './dto/upsert-ot-sensory-processing.dto';
import {
  OtAuditoryProcessing,
  OtBehavioralOutcomes,
  OtBehavioralOutcomesEmotions,
  OtEmotionalSensoryResponses,
  OtEnduranceToneProcessing,
  OtModulationBodyPosition,
  OtModulationMovementActivity,
  OtModulationSensoryEmotional,
  OtModulationVisualEmotional,
  OtMultisensoryProcessing,
  OtOralSensoryProcessing,
  OtSensoryProcessing,
  OtTouchProcessing,
  OtVestibularProcessing,
  OtVisualProcessing,
} from './entities/ot-sensory-processing.entity';
import { OtCognitivePerceptualSkills } from './entities/ot-cognitive-perceptual-skills.entity';
import { UpsertOtCognitivePerceptualSkillsDto } from './dto/upsert-ot-cognitive-perceptual-skills.dto';
import { OtCognitiveSkillsAssessmentChecklist } from './entities/ot-cognitive-skills-assessment-checklist.entity';
import { UpsertOtCognitiveSkillsAssessmentChecklistDto } from './dto/upsert-ot-cognitive-skills-assessment-checklist.dto';
import { OtPerceptualSkillsAssessmentChecklist } from './entities/ot-perceptual-skills-assessment-checklist.entity';
import { UpsertOtPerceptualSkillsAssessmentChecklistDto } from './dto/upsert-ot-perceptual-skills-assessment-checklist.dto';
import { OtCommunicationSkills } from './entities/ot-communication-skills.entity';
import { UpsertOtCommunicationSkillsDto } from './entities/upsert-ot-communication-skills.dto';
import { OtEmotionalAwarenessExpression } from './entities/ot-emotional-awareness-expression.entity';
import { UpsertOtEmotionalAwarenessExpressionDto } from './dto/upsert-ot-emotional-awareness-expression.dto';
import { OtSelfRegulationCoping } from './entities/ot-self-regulation-coping.entity';
import { UpsertOtSelfRegulationCopingDto } from './dto/upsert-ot-self-regulation-coping.dto';
import { formatDate, formatTime } from 'src/utils/formatDate';
import { OtBehavior } from '../special-educator/entities/ot-behavior.entity';
import { UpsertOtBehaviorDto } from './dto/upsert-ot-behavior.dto';
import { OtSocialSkills } from './entities/ot-social-skills.entity';
import { UpsertOtSocialSkillsDto } from './dto/upsert-ot-social-skills.dto';
import { LevelMaster } from '../admin/entities/level.entity';
import { DurationMaster } from '../admin/entities/duration.entity';
import { CreateStudentGoalDto } from './dto/create-student-goal.dto';
import { SubGoals } from '../clinical-psychologist/entities/subgoals.entity';
import { OtActivitiesOfDailyLiving } from './entities/ot-activities-of-daily-living.entity';
import { UpsertOtActivitiesOfDailyLivingDto } from './dto/upsert-ot-activities-of-daily-living.dto';
import { OtAssistiveDevices } from './entities/ot-assistive-devices.entity';
import { UpsertOtAssistiveDevicesDto } from './dto/upsert-ot-assistive-devices.dto';
import { OtClassroomBehaviour } from './entities/ot-classroom-behaviour.entity';
import { UpsertOtClassroomBehaviourDto } from './dto/upsert-ot-classroom-behaviour.dto';
import { MarkAttendanceDto } from './dto/mark-attendance.dto';
import { OtPlaySkills } from './entities/ot-play-skills.entity';
import { UpsertOtPlaySkillsDto } from './dto/upsert-ot-play-skills.dto';
import { EducatorMaster } from '../special-educator/entities/educator.entity';
import { FormFinalSubmitDto } from './dto/form-final-submit.dto';
import { SessionType } from 'src/utils/enums';
import { SpecializationMaster } from '../roles/entities/role.entity';
import { UpsertOtSensoryProcessingCommonDto } from './dto/Oot-sensory-processing-common.dto';

@Injectable()
export class OtService {
  constructor(
    @InjectRepository(OtChiefComplaintsObservations)
    private readonly otChiefComplaintsObservationsRepository: Repository<OtChiefComplaintsObservations>,
    @InjectRepository(OtChiefComplaintDetailAnalysis)
    private readonly otChiefComplaintDetailAnalysisRepository: Repository<OtChiefComplaintDetailAnalysis>,
    @InjectRepository(OtGrossMotorSkills)
    private readonly otGrossMotorSkillsRepository: Repository<OtGrossMotorSkills>,
    @InjectRepository(OtMuscleTone)
    private readonly otMuscleToneRepository: Repository<OtMuscleTone>,

    @InjectRepository(OtMuscleStrength)
    private readonly otMuscleStrengthRepository: Repository<OtMuscleStrength>,
    @InjectRepository(OtRom)
    private readonly otRomRepository: Repository<OtRom>,
    @InjectRepository(OtBalance)
    private readonly otBalanceRepository: Repository<OtBalance>,
    @InjectRepository(OtSpeedAgility)
    private readonly otSpeedAgilityRepository: Repository<OtSpeedAgility>,
    @InjectRepository(TransferMapping)
    private readonly transferMappingRepository: Repository<TransferMapping>,
    @InjectRepository(OtEndurance)
    private readonly otEnduranceRepository: Repository<OtEndurance>,
    @InjectRepository(OtReflexes)
    private readonly otReflexesRepository: Repository<OtReflexes>,
    @InjectRepository(OtFineMotorSkills)
    private readonly otFineMotorSkillsRepository: Repository<OtFineMotorSkills>,
    @InjectRepository(OtGraspDevelopment)
    private readonly otGraspDevelopmentRepository: Repository<OtGraspDevelopment>,
    @InjectRepository(OtInHandManipulation)
    private readonly otInHandManipulationRepository: Repository<OtInHandManipulation>,
    @InjectRepository(OtCoordination)
    private readonly otCoordinationRepository: Repository<OtCoordination>,
    @InjectRepository(UserSpecializationMapping)
    private readonly userSpecializationMappingRepository: Repository<UserSpecializationMapping>,
    @InjectRepository(OtNonEquilibriumTests)
    private readonly otNonEquilibriumTestsRepository: Repository<OtNonEquilibriumTests>,
    @InjectRepository(OtEquilibriumTests)
    private readonly otEquilibriumTestsRepository: Repository<OtEquilibriumTests>,
    @InjectRepository(OtSensoryProcessing)
    private readonly otSensoryProcessingRepository: Repository<OtSensoryProcessing>,
    @InjectRepository(OtCognitivePerceptualSkills)
    private readonly otCognitivePerceptualSkillsRepository: Repository<OtCognitivePerceptualSkills>,
    @InjectRepository(OtCognitiveSkillsAssessmentChecklist)
    private otCognitiveSkillsAssessmentChecklistRepository: Repository<OtCognitiveSkillsAssessmentChecklist>,
    @InjectRepository(LevelMaster)
    private readonly levelMasterRepository: Repository<LevelMaster>,
    @InjectRepository(DurationMaster)
    private readonly durationMasterRepository: Repository<DurationMaster>,
    @InjectRepository(OtPerceptualSkillsAssessmentChecklist)
    private otPerceptualSkillsRepository: Repository<OtPerceptualSkillsAssessmentChecklist>,
    @InjectRepository(OtCommunicationSkills)
    private otCommunicationSkillsRepository: Repository<OtCommunicationSkills>,
    @InjectRepository(OtEmotionalAwarenessExpression)
    private otEmotionalAwarenessExpressionRepository: Repository<OtEmotionalAwarenessExpression>,
    @InjectRepository(OtSelfRegulationCoping)
    private otSelfRegulationCopingRepository: Repository<OtSelfRegulationCoping>,
    @InjectRepository(OtBehavior)
    private otBehaviorRepository: Repository<OtBehavior>,
    @InjectRepository(OtSocialSkills)
    private otSocialSkillsRepository: Repository<OtSocialSkills>,
    @InjectRepository(OtActivitiesOfDailyLiving)
    private readonly otActivitiesOfDailyLivingRepository: Repository<OtActivitiesOfDailyLiving>,
    @InjectRepository(OtAssistiveDevices)
    private readonly otAssistiveDevicesRepository: Repository<OtAssistiveDevices>,
    @InjectRepository(OtClassroomBehaviour)
    private readonly otClassroomBehaviourRepository: Repository<OtClassroomBehaviour>,
    @InjectRepository(SlotGoalMapping)
    private readonly slotGoalMappingRepository: Repository<SlotGoalMapping>,
    @InjectRepository(SlotBookingMaster)
    private readonly slotBookingRepository: Repository<SlotBookingMaster>,
    @InjectRepository(OtPlaySkills)
    private readonly repo: Repository<OtPlaySkills>,
    private connection: Connection,
    @InjectRepository(OtAuditoryProcessing)
    private readonly auditoryRepo: Repository<OtAuditoryProcessing>,

    @InjectRepository(OtVisualProcessing)
    private readonly visualRepo: Repository<OtVisualProcessing>,

    @InjectRepository(OtVestibularProcessing)
    private readonly vestibularRepo: Repository<OtVestibularProcessing>,

    @InjectRepository(OtTouchProcessing)
    private readonly touchRepo: Repository<OtTouchProcessing>,

    @InjectRepository(OtMultisensoryProcessing)
    private readonly multisensoryRepo: Repository<OtMultisensoryProcessing>,

    @InjectRepository(OtOralSensoryProcessing)
    private readonly oralRepo: Repository<OtOralSensoryProcessing>,

    @InjectRepository(OtEnduranceToneProcessing)
    private readonly enduranceToneRepo: Repository<OtEnduranceToneProcessing>,

    @InjectRepository(OtModulationBodyPosition)
    private readonly modulationBodyRepo: Repository<OtModulationBodyPosition>,

    @InjectRepository(OtModulationMovementActivity)
    private readonly modulationMovementRepo: Repository<OtModulationMovementActivity>,

    @InjectRepository(OtModulationSensoryEmotional)
    private readonly modulationSensoryRepo: Repository<OtModulationSensoryEmotional>,

    @InjectRepository(OtModulationVisualEmotional)
    private readonly modulationVisualRepo: Repository<OtModulationVisualEmotional>,

    @InjectRepository(OtEmotionalSensoryResponses)
    private readonly emotionalRepo: Repository<OtEmotionalSensoryResponses>,

    @InjectRepository(OtBehavioralOutcomes)
    private readonly behavioralRepo: Repository<OtBehavioralOutcomes>,

    @InjectRepository(OtBehavioralOutcomesEmotions)
    private readonly otBehavioralOutcomesEmotionsRepo: Repository<OtBehavioralOutcomesEmotions>,
  ) {}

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

  async upsertOtChiefComplaintsObservations(
    dto: UpsertOtChiefComplaintsObservationsDto,
    loginUserId: number,
  ) {
    return this.baseUpsert(
      this.otChiefComplaintsObservationsRepository,
      dto,
      loginUserId,
    );
  }

  async upsertOtChiefComplaintDetailAnalysis(
    dto: UpsertOtChiefComplaintDetailAnalysisDto,
    loginUserId: number,
  ) {
    return this.baseUpsert(
      this.otChiefComplaintDetailAnalysisRepository,
      dto,
      loginUserId,
    );
  }

  async upsertOtGrossMotorSkills(
    dto: UpsertOtGrossMotorSkillsDto,
    loginUserId: number,
  ) {
    return this.baseUpsert(this.otGrossMotorSkillsRepository, dto, loginUserId);
  }

  async upsertOtMuscleTone(dto: UpsertOtMuscleToneDto, loginUserId: number) {
    return this.baseUpsert(this.otMuscleToneRepository, dto, loginUserId);
  }

  async upsertOtMuscleStrength(
    dto: UpsertOtMuscleStrengthDto,
    loginUserId: number,
  ) {
    return this.baseUpsert(this.otMuscleStrengthRepository, dto, loginUserId);
  }

  async upsertOtRom(dto: UpsertOtRomDto, loginUserId: number) {
    return this.baseUpsert(this.otRomRepository, dto, loginUserId);
  }
  async upsertOtBalance(dto: UpsertOtBalanceDto, loginUserId: number) {
    return this.baseUpsert(this.otBalanceRepository, dto, loginUserId);
  }

  async upsertOtSpeedAgility(
    dto: UpsertOtSpeedAgilityDto,
    loginUserId: number,
  ) {
    return this.baseUpsert(this.otSpeedAgilityRepository, dto, loginUserId);
  }

  async upsertOtEndurance(dto: UpsertOtEnduranceDto, loginUserId: number) {
    return this.baseUpsert(this.otEnduranceRepository, dto, loginUserId);
  }

  async upsertOtReflexes(dto: UpsertOtReflexesDto, loginUserId: number) {
    return this.baseUpsert(this.otReflexesRepository, dto, loginUserId);
  }

  async upsertOtFineMotorSkills(
    dto: UpsertOtFineMotorSkillsDto,
    loginUserId: number,
  ) {
    return this.baseUpsert(this.otFineMotorSkillsRepository, dto, loginUserId);
  }

  async upsertOtGraspDevelopment(
    dto: UpsertOtGraspDevelopmentDto,
    loginUserId: number,
  ) {
    return this.baseUpsert(this.otGraspDevelopmentRepository, dto, loginUserId);
  }

  async upsertOtInHandManipulation(
    dto: UpsertOtInHandManipulationDto,
    loginUserId: number,
  ) {
    return this.baseUpsert(
      this.otInHandManipulationRepository,
      dto,
      loginUserId,
    );
  }

  async upsertOtCoordination(
    dto: UpsertOtCoordinationDto,
    loginUserId: number,
  ) {
    return this.baseUpsert(this.otCoordinationRepository, dto, loginUserId);
  }

  async upsertOtNonEquilibriumTests(
    dto: UpsertOtNonEquilibriumTestsDto,
    loginUserId: number,
  ) {
    return this.baseUpsert(
      this.otNonEquilibriumTestsRepository,
      dto,
      loginUserId,
    );
  }

  async upsertOtEquilibriumTests(
    dto: UpsertOtEquilibriumTestsDto,
    loginUserId: number,
  ) {
    return this.baseUpsert(this.otEquilibriumTestsRepository, dto, loginUserId);
  }

  async upsertOtSensoryProcessing(
    dto: UpsertOtSensoryProcessingDto,
    loginUserId: number,
  ) {
    return this.baseUpsert(
      this.otSensoryProcessingRepository,
      dto,
      loginUserId,
    );
  }

  async upsertOtCognitivePerceptualSkills(
    dto: UpsertOtCognitivePerceptualSkillsDto,
    loginUserId: number,
  ) {
    return this.baseUpsert(
      this.otCognitivePerceptualSkillsRepository,
      dto,
      loginUserId,
    );
  }

  async upsertOtCognitiveSkillsAssessmentChecklist(
    dto: UpsertOtCognitiveSkillsAssessmentChecklistDto,
    loginUserId: number,
  ) {
    return this.baseUpsert(
      this.otCognitiveSkillsAssessmentChecklistRepository,
      dto,
      loginUserId,
    );
  }

  async upsertOtPerceptualSkillsAssessmentChecklist(
    dto: UpsertOtPerceptualSkillsAssessmentChecklistDto,
    loginUserId: number,
  ) {
    return this.baseUpsert(this.otPerceptualSkillsRepository, dto, loginUserId);
  }

  async upsertOtCommunicationSkills(
    dto: UpsertOtCommunicationSkillsDto,
    loginUserId: number,
  ) {
    return this.baseUpsert(
      this.otCommunicationSkillsRepository,
      dto,
      loginUserId,
    );
  }

  async upsertOtEmotionalAwarenessExpression(
    dto: UpsertOtEmotionalAwarenessExpressionDto,
    loginUserId: number,
  ) {
    return this.baseUpsert(
      this.otEmotionalAwarenessExpressionRepository,
      dto,
      loginUserId,
    );
  }
  async upsertOtSelfRegulationCoping(
    dto: UpsertOtSelfRegulationCopingDto,
    loginUserId: number,
  ) {
    return this.baseUpsert(
      this.otSelfRegulationCopingRepository,
      dto,
      loginUserId,
    );
  }

  async upsertOtBehavior(dto: UpsertOtBehaviorDto, loginUserId: number) {
    return this.baseUpsert(this.otBehaviorRepository, dto, loginUserId);
  }

  async upsertOtSocialSkills(
    dto: UpsertOtSocialSkillsDto,
    loginUserId: number,
  ) {
    return this.baseUpsert(this.otSocialSkillsRepository, dto, loginUserId);
  }

  async dashboardStats(userId: number, specializationId: number) {
    try {
      const result = await this.transferMappingRepository
        .createQueryBuilder('tm')
        // .innerJoin(UserMaster, 'um', 'um.id=tm.toId AND um.roleId=3') //4 role id for therapist
        .innerJoin(UserMaster, 'um', 'um.id=tm.toId')
        .innerJoin(SpecializationMaster, 'spm', 'spm.id=:specializationId', {
          specializationId,
        })
        .innerJoin(UserSpecializationMapping, 'uspm', 'uspm.userId=:userId', {
          userId,
        })
        .innerJoin(Student, 'sm', 'sm.id = tm.studentId')
        .leftJoin(
          Goals,
          'gm',
          'gm.studentId = sm.id AND gm.createdBy = :userId',
          { userId },
        )
        .select([
          'COUNT(DISTINCT tm.studentId) AS assignedStudentCount',
          `COUNT(DISTINCT CASE 
            WHEN gm.studentId IS NULL THEN sm.id 
        END) AS noGoalSetCount`,
          `COUNT(DISTINCT CASE 
            WHEN tm.finalSubmit = '0' THEN tm.studentId 
        END) AS assessmentPendingCount`,
        ])
        .where('tm.toId = :userId', { userId })
        .getRawOne();

      return {
        assignedStudents: result?.assignedStudentCount || 0,
        goalNotSet: result?.noGoalSetCount || 0,
        assessmentPending: result?.assessmentPendingCount || 0,
      };
    } catch (err) {
      if (err.status) throw err;
      if (err.response) {
        throw new HttpException(err.response.data.error, err.response.status);
      }
      throw new HttpException(err, HttpStatus.NOT_FOUND);
    }
  }

  async getOtStudents(userId: number, userSpecializationId: number) {
    try {
      // const getStudents = await this.transferMappingRepository
      //   .createQueryBuilder('tm')
      //   .innerJoin(
      //     UserSpecializationMapping,
      //     'usm',
      //     'usm.specializationId = tm.toSpecializationId AND usm.userId = tm.toId',
      //   )
      //   .innerJoin(Student, 'sm', 'sm.id = tm.studentId')
      //   .leftJoin(
      //     OtChiefComplaintsObservations,
      //     'ot',
      //     'tm.toId = ot.updatedBy AND tm.studentId = ot.studentId',
      //   )
      //   .select(
      //     `sm.id, sm.name, sm.gender, sm.gradeId, TIMESTAMPDIFF(YEAR, dob, CURDATE()) AS age,
      //     (case when ot.id IS NULL then "Pending" ELSE "Inprocess" end) processStatus`,
      //   )
      //   .where(
      //     'usm.specializationId = ' +
      //       userSpecializationId +
      //       ' AND usm.userId = ' +
      //       userId,
      //   )
      //   .getRawMany();

      //-------------FOR SCHEDULED & DONE STATUS----------------
      const getStudents = await this.transferMappingRepository
        .createQueryBuilder('tm')
        .innerJoin('studentmaster', 'sm', 'sm.id = tm.studentId')
        .select([
          'sm.id AS id',
          'sm.name AS name',
          'sm.gender AS gender',
          'sm.gradeId AS gradeId',
          'TIMESTAMPDIFF(YEAR, sm.dob, CURDATE()) AS age',
          `CASE
          WHEN tm.finalSubmit = 0 THEN 'Pending'
          ELSE 'Done'
       END AS processStatus`,
        ])
        .where('tm.toId = :toId', { toId: userId })
        .orderBy('tm.createdAt', 'DESC')
        .getRawMany();

      //-------------FOR SCHEDULED & PENDING STATUS----------------
      // const getStudents = await this.slotBookingRepository
      //   .createQueryBuilder('sbm')
      //   .innerJoin('studentmaster', 'sm', 'sm.id = sbm.studentId')
      //   .select([
      //     'sm.id AS id',
      //     'sm.name AS name',
      //     'sm.gender AS gender',
      //     'sm.gradeId AS gradeId',
      //     'TIMESTAMPDIFF(YEAR, sm.dob, CURDATE()) AS age',
      //     `CASE
      //       WHEN sbm.status = 0 THEN 'Pending'
      //       WHEN sbm.status = 2 THEN 'Scheduled'
      //       ELSE 'Done'
      //    END AS processStatus`,
      //   ])
      //   .where('sbm.userId = :userId', { userId })
      //   .andWhere('sbm.sessionType != :sessionType', { sessionType: 2 }) // OT session
      //   .andWhere('sbm.status != :cancelled', { cancelled: 1 })
      //   .orderBy('sbm.createdAt', 'DESC')
      //   .getRawMany();

      return getStudents;
    } catch (err) {
      if (err.status) throw err;
      if (err.response) {
        throw new HttpException(err.response.data.error, err.response.status);
      }
      throw new HttpException(err, HttpStatus.NOT_FOUND);
    }
  }

  async getOtStudentsAssessmentList(
    userId: number,
    userSpecializationId: number,
    page: number,
    limit: number,
    search: any,
    status: string,
  ) {
    try {
      const offset = (page - 1) * limit;

      const date = formatDate(new Date());
      const time = formatTime(new Date());

      let query = this.transferMappingRepository
        .createQueryBuilder('tm')
        .innerJoin(
          UserSpecializationMapping,
          'usm',
          'usm.specializationId = tm.toSpecializationId AND usm.userId = tm.toId',
        )
        .innerJoin(Student, 'sm', 'sm.id = tm.studentId')
        .leftJoin(
          OtChiefComplaintsObservations,
          'ot',
          'tm.toId = ot.updatedBy AND tm.studentId = ot.studentId',
        )
        .leftJoin(
          EducatorMaster,
          'em',
          'tm.fromId = em.userId AND tm.fromSpecializationId = 1',
        )
        .leftJoin(
          SlotBookingMaster,
          'sbm',
          `sbm.userId = usm.userId AND sbm.studentId = sm.id AND sbm.toSpecializationId = tm.toSpecializationId AND sbm.sessionType = 1 AND (sbm.bookingDate > :date
           OR (
            sbm.bookingDate = :date
            AND EXISTS (
                SELECT 1 
                FROM slottimemaster stm2
                WHERE stm2.id = sbm.slotId
               -- AND stm2.startTime >= :time
            )
            )
        )`,
          { date, time },
        )
        .leftJoin(SlotTimeMaster, 'stm', 'sbm.slotId = stm.id')
        .select(
          `sm.id AS studentId, sm.name AS studentName, sm.gender, sm.gradeId, sm.dob,
           TIMESTAMPDIFF(YEAR, dob, CURDATE()) AS age,em.name AS psychologist , 
           (case when ot.id IS NULL then "Pending" ELSE "Inprocess" end) processStatus, ifnull(sbm.bookingDate,null) bookingDate,
              (CASE 
               WHEN sbm.status is null THEN 'Pending'
              WHEN sbm.status = 0 THEN 'Pending'
              WHEN sbm.status = 1 THEN 'Done'
              WHEN sbm.status = 2 THEN 'Scheduled'
              END) AS sessionStatus,
             stm.startTime, stm.endTime`,
        )
        .where(
          'usm.specializationId = ' +
            userSpecializationId +
            ' AND usm.userId = ' +
            userId,
        );

      if (search) {
        query.andWhere(
          '(sm.id like "%' + search + '%" or sm.name like "%' + search + '%")',
        );
      }

      // if (status) {
      //   if (status == 'Pending') {
      //     query.andWhere('sbm.id IS NULL');
      //   } else {
      //     query.andWhere('sbm.id IS not NULL');
      //   }
      // }

      if (status != null) {
        if (status == '0') {
          query.andWhere('(sbm.status = 0 OR sbm.id IS NULL)');
        } else {
          query.andWhere('sbm.status = :status', { status });
        }
      }

      const total = await query.getCount();

      const getStudents = await query.offset(offset).limit(limit).getRawMany();
      return {
        page,
        limit,
        total,
        data: getStudents,
      };
    } catch (err) {
      if (err.status) throw err;
      if (err.response) {
        throw new HttpException(err.response.data.error, err.response.status);
      }
      throw new HttpException(err, HttpStatus.NOT_FOUND);
    }
  }

  async upcomingSession(
    userId: number,
    userSpecializationId: number,
    page: number,
    limit: number,
    sessionType: number,
  ) {
    try {
      const offset = (page - 1) * limit;

      const now = new Date(
        new Date().toLocaleString('en-US', { timeZone: 'Asia/Kolkata' }),
      );
      const date = formatDate(now);
      const time = formatTime(now);
      console.log('\n', time);

      let query = this.transferMappingRepository
        .createQueryBuilder('tm')
        .innerJoin('educatormaster', 'em', 'em.userId = tm.toId')
        .innerJoin(
          UserSpecializationMapping,
          'usm',
          'usm.specializationId = tm.toSpecializationId AND usm.userId = tm.toId',
        )
        .innerJoin(Student, 'sm', 'sm.id = tm.studentId')
        .innerJoin(
          SlotBookingMaster,
          'sbm',
          'sbm.userId = usm.userId AND sbm.studentId = sm.id AND sbm.toSpecializationId = tm.toSpecializationId',
        )
        .innerJoin(SlotTimeMaster, 'stm', 'sbm.slotId = stm.id')
        .select(
          // `sm.id AS studentId, sm.name AS studentName, sm.gender, sm.gradeId, sm.dob, ifnull(sbm.title,"-") bookingTitle,
          // ifnull(sbm.bookingDate,"-") bookingDate, stm.startTime,stm.endTime,CONCAT(em.name, ' (', GROUP_CONCAT(sm.name SEPARATOR ', '), ')') AS educatorName`,
          `sm.id AS studentId, sm.name AS studentName, sm.gender, sm.gradeId, sm.dob, ifnull(sbm.title,"-") bookingTitle, 
          ifnull(sbm.bookingDate,"-") bookingDate, stm.startTime,stm.endTime,CONCAT(em.name, ' (', sm.name, ')') AS educatorName`,
        )
        .where(
          'usm.specializationId = ' +
            userSpecializationId +
            ' AND usm.userId = ' +
            userId +
            ' and (sbm.bookingDate > "' +
            date +
            '" or (sbm.bookingDate = "' +
            date +
            '" and stm.startTime >="' +
            time +
            '"))',
        )
        .andWhere('sbm.status = :status', { status: 2 }); // ✅ added
      // .groupBy('sm.id'); // added
      // .distinct(true);

      if (sessionType > 0 && sessionType < 3) {
        query.andWhere(' sbm.sessionType =:sessionType', { sessionType });
      }

      const total = await query.getCount();

      const getSessions = await query.offset(offset).limit(limit).getRawMany();

      return {
        page,
        limit,
        total,
        data: getSessions,
      };
    } catch (err) {
      if (err.status) throw err;
      if (err.response) {
        throw new HttpException(err.response.data.error, err.response.status);
      }
      throw new HttpException(err, HttpStatus.BAD_REQUEST);
    }
  }

  async getOtStudentsGoalList(
    userId: number,
    userSpecializationId: number,
    page: number,
    limit: number,
    search: any,
    status: string,
  ) {
    try {
      const offset = (page - 1) * limit;

      const date = formatDate(new Date());
      const time = formatTime(new Date());

      let query = this.transferMappingRepository
        .createQueryBuilder('tm')
        .innerJoin(
          UserSpecializationMapping,
          'usm',
          'usm.specializationId = tm.toSpecializationId AND usm.userId = tm.toId',
        )
        .innerJoin(Student, 'sm', 'sm.id = tm.studentId')
        .innerJoin(
          SlotBookingMaster,
          'sbm1',
          'sbm1.userId = usm.userId AND sbm1.studentId = sm.id AND sbm1.toSpecializationId = tm.toSpecializationId AND sbm1.sessionType = 1 and sbm1.status = 1',
        )
        .leftJoin(
          Goals,
          'g',
          'tm.toId = g.createdBy AND tm.studentId = g.studentId',
        )
        .leftJoin(SubGoals, 'sg', 'g.id = sg.goalId')
        .leftJoin(
          UserMaster,
          'um',
          'tm.fromId = um.id AND tm.fromSpecializationId = 1',
        )
        .leftJoin(
          SlotBookingMaster,
          'sbm',
          `sbm.userId = usm.userId AND sbm.studentId = sm.id AND sbm.toSpecializationId = tm.toSpecializationId AND sbm.sessionType = 2 AND (sbm.bookingDate > :date
           OR (
            sbm.bookingDate = :date
            AND EXISTS (
                SELECT 1 
                FROM slottimemaster stm2
                WHERE stm2.id = sbm.slotId
                AND stm2.startTime >= :time
            )
            )
        )`,
          { date, time },
        )
        .leftJoin(SlotTimeMaster, 'stm', 'sbm.slotId = stm.id')
        .select(
          'sm.id AS studentId, sm.name AS studentName, sm.gender, sm.gradeId, sm.dob, TIMESTAMPDIFF(YEAR, dob, CURDATE()) AS age, COUNT(DISTINCT sg.id) AS activeGoals, concat(um.firstName," ",um.lastName) AS psychologist , (case when g.id IS not NULL then 1 ELSE 0 end) isGoalSet, ifnull(sbm.bookingDate,"-") bookingDate, (case when sbm.id IS NULL then "Pending" ELSE "Scheduled" end) sessionStatus, stm.startTime, stm.endTime',
        )
        .where(
          'usm.specializationId = ' +
            userSpecializationId +
            ' AND usm.userId = ' +
            userId,
        );

      if (search) {
        query.andWhere(
          '(sm.id like "%' + search + '%" or sm.name like "%' + search + '%")',
        );
      }

      if (status) {
        if (status == 'Pending') {
          query.andWhere('sbm.id IS NULL');
        } else {
          query.andWhere('sbm.id IS not NULL');
        }
      }

      const total = await query.getCount();

      const getStudents = await query
        .groupBy('tm.id')
        .offset(offset)
        .limit(limit)
        .getRawMany();

      return {
        page,
        limit,
        total,
        data: getStudents,
      };
    } catch (err) {
      if (err.status) throw err;
      if (err.response) {
        throw new HttpException(err.response.data.error, err.response.status);
      }
      throw new HttpException(err, HttpStatus.NOT_FOUND);
    }
  }

  async getLevelData() {
    try {
      const data = await this.levelMasterRepository.find({
        where: { status: 1 },
        select: ['id', 'level'],
      });

      return data;
    } catch (err) {
      if (err.status) throw err;
      if (err.response) {
        throw new HttpException(err.response.data.error, err.response.status);
      }
      throw new HttpException(err, HttpStatus.NOT_FOUND);
    }
  }

  async getDurationData() {
    try {
      const data = await this.durationMasterRepository.find({
        where: { status: 1 },
        select: ['id', 'name'],
      });

      return data;
    } catch (err) {
      if (err.status) throw err;
      if (err.response) {
        throw new HttpException(err.response.data.error, err.response.status);
      }
      throw new HttpException(err, HttpStatus.NOT_FOUND);
    }
  }

  async createStudentGoal(dto: CreateStudentGoalDto, userId: number) {
    const queryRunner = this.connection.createQueryRunner();

    await queryRunner.connect();
    await queryRunner.startTransaction();

    try {
      //  Check existing student with title
      const existingGoal = await queryRunner.manager.findOne(Goals, {
        where: {
          title: dto.title,
          studentId: { id: dto.studentId.toString() },
          createdBy: { id: userId.toString() },
        },
      });

      if (existingGoal) {
        throw new HttpException(
          `${dto.title} already exists!`,
          HttpStatus.BAD_REQUEST,
        );
      }
      //  Save Goal in Goals
      const goal = queryRunner.manager.create(Goals, {
        title: dto.title,
        behaviour: dto.behavior,
        accuracy: dto.accuracy,
        levelId: { id: dto.levelId },
        durationId: { id: dto.durationId },
        studentId: { id: dto.studentId.toString() },
        createdBy: { id: userId.toString() },
      });

      const savedGoal = await queryRunner.manager.save(Goals, goal);

      // Save Subgoal Mapping

      for (var i = 0; i < dto.subGoals.length; i++) {
        const subGoalsData = queryRunner.manager.create(SubGoals, {
          goalId: { id: savedGoal.id } as any,
          title: dto.subGoals[i].title,
          createdBy: { id: userId.toString() },
        });

        await queryRunner.manager.save(SubGoals, subGoalsData);
      }

      // Commit transaction
      await queryRunner.commitTransaction();

      return 'Goal successfully created!';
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

  async upsertOtActivitiesOfDailyLiving(
    dto: UpsertOtActivitiesOfDailyLivingDto,
    loginUserId: number,
  ) {
    return this.baseUpsert(
      this.otActivitiesOfDailyLivingRepository,
      dto,
      loginUserId,
    );
  }

  async upsertOtAssistiveDevices(
    dto: UpsertOtAssistiveDevicesDto,
    loginUserId: number,
  ) {
    return this.baseUpsert(this.otAssistiveDevicesRepository, dto, loginUserId);
  }

  async upsertOtClassroomBehaviour(
    dto: UpsertOtClassroomBehaviourDto,
    loginUserId: number,
  ) {
    const queryRunner =
      this.otClassroomBehaviourRepository.manager.connection.createQueryRunner();

    await queryRunner.connect();
    await queryRunner.startTransaction();

    try {
      // 1️⃣ Save OT Classroom Behaviour
      const result = await this.baseUpsert(
        queryRunner.manager.getRepository(OtClassroomBehaviour),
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

      return result;
    } catch (error: any) {
      await queryRunner.rollbackTransaction();
      throw new InternalServerErrorException(error.message);
    } finally {
      await queryRunner.release();
    }
  }

  async markStudentAttendance(dto: MarkAttendanceDto, userId: number) {
    const queryRunner = this.connection.createQueryRunner();

    await queryRunner.connect();
    await queryRunner.startTransaction();

    try {
      // 2️⃣ Slot Booking update
      await queryRunner.manager.update(
        SlotBookingMaster,
        {
          id: dto.slotBookingId,
        },
        {
          remarks: dto.remarks,
          attendance: dto.attendance,
        },

        // UPDATE LANGUAGES
      );

      if (dto.slotBookingId > 0) {
        await this.slotGoalMappingRepository.delete({
          slotBookingId: { id: dto.slotBookingId.toString() },
        });

        for (var i = 0; i < dto.subGoalId.length; i++) {
          const subGoalsData = queryRunner.manager.create(SlotGoalMapping, {
            slotBookingId: { id: dto.slotBookingId.toString() } as any,
            subGoalId: { id: dto.subGoalId[i].id.toString() } as any,
            createdBy: { id: userId.toString() },
          });

          await queryRunner.manager.save(SlotGoalMapping, subGoalsData);
        }
      }

      // Commit transaction
      await queryRunner.commitTransaction();
      return 'Attendance Updated!';
    } catch (error: any) {
      await queryRunner.rollbackTransaction();
      throw new InternalServerErrorException(error.message);
    } finally {
      await queryRunner.release();
    }
  }

  async getAttendanceDetails(slotBookingId: number, userId: number) {
    try {
      const result = await this.slotBookingRepository
        .createQueryBuilder('sbm')
        .innerJoin(
          Goals,
          'g',
          'sbm.studentId = g.studentId AND sbm.userId = g.createdBy',
        )
        .innerJoin(SubGoals, 'sg', 'g.id = sg.goalId')
        .leftJoin(
          SlotGoalMapping,
          'sgm',
          'sg.id = sgm.subGoalId AND sbm.id =sgm.slotBookingId',
        )
        .select(
          'sbm.id AS slotBookingId, sbm.remarks, sbm.attendance, sg.id AS subGoalId, sg.title AS subGoalTitle,g.title AS goalTitle, (case when sgm.id IS NULL then 0 ELSE 1 END) slotGoalMappingStatus',
        )
        .where('sbm.id = ' + slotBookingId)
        .getRawMany();

      return result;
    } catch (err) {
      if (err.status) throw err;
      if (err.response) {
        throw new HttpException(err.response.data.error, err.response.status);
      }
      throw new HttpException(err, HttpStatus.NOT_FOUND);
    }
  }

  async upsertplayskills(dto: UpsertOtPlaySkillsDto, loginUserId: number) {
    return this.baseUpsert(this.repo, dto, loginUserId);
  }

  async finalSubmit(dto: FormFinalSubmitDto, loginUserId: number) {
    const queryRunner = this.connection.createQueryRunner();

    await queryRunner.connect();
    await queryRunner.startTransaction();

    try {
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

      return 'Successfully Submitted';
    } catch (error: any) {
      await queryRunner.rollbackTransaction();
      throw new InternalServerErrorException(error.message);
    } finally {
      await queryRunner.release();
    }
  }

  async auditoryProcessing(
    dto: UpsertOtSensoryProcessingCommonDto,
    loginUserId: number,
  ) {
    return this.baseUpsert(this.auditoryRepo, dto, loginUserId);
  }

  async visualProcessing(
    dto: UpsertOtSensoryProcessingCommonDto,
    loginUserId: number,
  ) {
    return this.baseUpsert(this.visualRepo, dto, loginUserId);
  }

  async vestibularProcessing(
    dto: UpsertOtSensoryProcessingCommonDto,
    loginUserId: number,
  ) {
    return this.baseUpsert(this.vestibularRepo, dto, loginUserId);
  }

  async touchProcessing(
    dto: UpsertOtSensoryProcessingCommonDto,
    loginUserId: number,
  ) {
    return this.baseUpsert(this.touchRepo, dto, loginUserId);
  }

  async multisensoryProcessing(
    dto: UpsertOtSensoryProcessingCommonDto,
    loginUserId: number,
  ) {
    return this.baseUpsert(this.multisensoryRepo, dto, loginUserId);
  }

  async oralSensoryProcessing(
    dto: UpsertOtSensoryProcessingCommonDto,
    loginUserId: number,
  ) {
    return this.baseUpsert(this.oralRepo, dto, loginUserId);
  }

  async enduranceToneProcessing(
    dto: UpsertOtSensoryProcessingCommonDto,
    loginUserId: number,
  ) {
    return this.baseUpsert(this.enduranceToneRepo, dto, loginUserId);
  }

  async modulationBodyPosition(
    dto: UpsertOtSensoryProcessingCommonDto,
    loginUserId: number,
  ) {
    return this.baseUpsert(this.modulationBodyRepo, dto, loginUserId);
  }

  async modulationMovementActivity(
    dto: UpsertOtSensoryProcessingCommonDto,
    loginUserId: number,
  ) {
    return this.baseUpsert(this.modulationMovementRepo, dto, loginUserId);
  }

  async modulationSensoryEmotional(
    dto: UpsertOtSensoryProcessingCommonDto,
    loginUserId: number,
  ) {
    return this.baseUpsert(this.modulationSensoryRepo, dto, loginUserId);
  }

  async modulationVisualEmotional(
    dto: UpsertOtSensoryProcessingCommonDto,
    loginUserId: number,
  ) {
    return this.baseUpsert(this.modulationVisualRepo, dto, loginUserId);
  }

  async emotionalSensoryResponses(
    dto: UpsertOtSensoryProcessingCommonDto,
    loginUserId: number,
  ) {
    return this.baseUpsert(this.emotionalRepo, dto, loginUserId);
  }

  async behavioralOutcomes(
    dto: UpsertOtSensoryProcessingCommonDto,
    loginUserId: number,
  ) {
    return this.baseUpsert(this.behavioralRepo, dto, loginUserId);
  }
  async behavioralOutcomesEmotionals(
    dto: UpsertOtSensoryProcessingCommonDto,
    loginUserId: number,
  ) {
    return this.baseUpsert(
      this.otBehavioralOutcomesEmotionsRepo,
      dto,
      loginUserId,
    );
  }
}
