import {
  Entity,
  Column,
  ManyToOne,
  JoinColumn,
  UpdateDateColumn,
  CreateDateColumn,
} from 'typeorm';
import { Base } from 'src/modules/base';
import { UserMaster } from 'src/modules/users/entities/user.entity';
import { Student } from 'src/modules/students/entities/student.entity';

/* -------------------- Personal History -------------------- */

@Entity({ name: 'cpsperenatalbirthhistory' })
export class CpsPerenatalBirthHistory extends Base {
  @Column({ type: 'varchar', nullable: true }) conceptionType: string;
  @Column({ type: 'varchar', nullable: true })
  bleedingDuringLatePregnancy: string;
  @Column({ type: 'json', nullable: true }) pregnancyHealth: any;
  @Column({ type: 'varchar', nullable: true }) xrayExposure: string;
  @Column({ type: 'text', nullable: true }) chiefComplaints: string;
  @Column({ type: 'text', nullable: true }) infectionFeverRashStd: string;
  @Column({ type: 'varchar', nullable: true })
  historyOfPsychologicalStress: string;
  @Column({ type: 'int', nullable: true }) motherAgeAtBirth: number;
  @Column({ type: 'text', nullable: true }) fetalGrowthRelatedIssues: string;
  @Column({ type: 'varchar', nullable: true }) percentage: string;

  // Student
  @Column({ type: 'bigint', nullable: true })
  studentId: number;

  @ManyToOne(() => Student, { nullable: true, onDelete: 'SET NULL' })
  @JoinColumn({ name: 'studentId' })
  student: Student;

  // Status
  @Column({
    type: 'tinyint',
    default: 1,
    comment: '0->Inactive,1->Active',
  })
  status: number;

  // Created By
  @Column({ type: 'bigint', nullable: true })
  createdBy: number;

  @ManyToOne(() => UserMaster, { nullable: true, onDelete: 'SET NULL' })
  @JoinColumn({ name: 'createdBy' })
  createdByUser: UserMaster;

  // Updated By
  @Column({ type: 'bigint', nullable: true })
  updatedBy: number;

  @ManyToOne(() => UserMaster, { nullable: true, onDelete: 'SET NULL' })
  @JoinColumn({ name: 'updatedBy' })
  updatedByUser: UserMaster;

  // Created At
  @CreateDateColumn({
    type: 'timestamp',
    default: () => 'CURRENT_TIMESTAMP',
  })
  createdAt: Date;

  // Updated At
  @UpdateDateColumn({
    type: 'timestamp',
    default: () => 'CURRENT_TIMESTAMP',
    onUpdate: 'CURRENT_TIMESTAMP',
  })
  updatedAt: Date;
}

@Entity({ name: 'cpsneonatalhistory' })
export class CpsNeonatalHistory extends Base {
  @Column({ type: 'varchar', nullable: true }) term: string;
  @Column({ type: 'varchar', nullable: true }) typeOfDelivery: string;
  @Column({ type: 'text', nullable: true }) complicationsDuringBirth: string;
  @Column({ type: 'varchar', nullable: true }) headInjuryDuringBirth: string;
  @Column({ type: 'varchar', nullable: true }) birthWeight: string;
  @Column({ type: 'varchar', nullable: true }) birthCry: string;
  @Column({ type: 'varchar', nullable: true }) nicuStay: string;
  @Column({ type: 'varchar', nullable: true }) nicuStayDuration: string;
  @Column({ type: 'text', nullable: true }) birthPositionTetheredCord: string;
  @Column({ type: 'varchar', nullable: true }) percentage: string;

  // Status
  @Column({
    type: 'tinyint',
    default: 1,
    comment: '0->Inactive,1->Active',
  })
  status: number;

  // Student
  @Column({ type: 'bigint', nullable: true })
  studentId: number;

  @ManyToOne(() => Student, { nullable: true, onDelete: 'SET NULL' })
  @JoinColumn({ name: 'studentId' })
  student: Student;

  // Created By
  @Column({ type: 'bigint', nullable: true })
  createdBy: number;

  @ManyToOne(() => UserMaster, { nullable: true, onDelete: 'SET NULL' })
  @JoinColumn({ name: 'createdBy' })
  createdByUser: UserMaster;

  // Updated By
  @Column({ type: 'bigint', nullable: true })
  updatedBy: number;

  @ManyToOne(() => UserMaster, { nullable: true, onDelete: 'SET NULL' })
  @JoinColumn({ name: 'updatedBy' })
  updatedByUser: UserMaster;

  // Created At
  @CreateDateColumn({
    type: 'timestamp',
    default: () => 'CURRENT_TIMESTAMP',
  })
  createdAt: Date;

  // Updated At
  @UpdateDateColumn({
    type: 'timestamp',
    default: () => 'CURRENT_TIMESTAMP',
    onUpdate: 'CURRENT_TIMESTAMP',
  })
  updatedAt: Date;
}

@Entity({ name: 'cpspostnatalhistory' })
export class CpsPostNatalHistory extends Base {
  @Column({ type: 'varchar', nullable: true }) infections: string;
  @Column({ type: 'varchar', nullable: true }) jaundice: string;
  @Column({ type: 'varchar', nullable: true }) feedingIssues: string;
  @Column({ type: 'varchar', nullable: true }) headInjury: string;
  @Column({ type: 'text', nullable: true }) otherComplications: string;
  @Column({ type: 'varchar', nullable: true }) vaccination: string;
  @Column({ type: 'text', nullable: true }) chiefComplaints: string;
  @Column({ type: 'varchar', nullable: true }) percentage: string;

  // Status
  @Column({
    type: 'tinyint',
    default: 1,
    comment: '0->Inactive,1->Active',
  })
  status: number;

  // Student
  @Column({ type: 'bigint', nullable: true })
  studentId: number;

  @ManyToOne(() => Student, { nullable: true, onDelete: 'SET NULL' })
  @JoinColumn({ name: 'studentId' })
  student: Student;

  // Created By
  @Column({ type: 'bigint', nullable: true })
  createdBy: number;

  @ManyToOne(() => UserMaster, { nullable: true, onDelete: 'SET NULL' })
  @JoinColumn({ name: 'createdBy' })
  createdByUser: UserMaster;

  // Updated By
  @Column({ type: 'bigint', nullable: true })
  updatedBy: number;

  @ManyToOne(() => UserMaster, { nullable: true, onDelete: 'SET NULL' })
  @JoinColumn({ name: 'updatedBy' })
  updatedByUser: UserMaster;

  // Created At
  @CreateDateColumn({
    type: 'timestamp',
    default: () => 'CURRENT_TIMESTAMP',
  })
  createdAt: Date;

  // Updated At
  @UpdateDateColumn({
    type: 'timestamp',
    default: () => 'CURRENT_TIMESTAMP',
    onUpdate: 'CURRENT_TIMESTAMP',
  })
  updatedAt: Date;
}

/* -------------------- Developmental History -------------------- */

@Entity({ name: 'cpsgrossmotor' })
export class CpsGrossMotor extends Base {
  @Column({ type: 'varchar', nullable: true }) neckHolding: string;
  @Column({ type: 'varchar', nullable: true }) standsAlone: string;
  @Column({ type: 'varchar', nullable: true }) walksAlone: string;
  @Column({ type: 'varchar', nullable: true }) runsWalksUpDown: string;
  @Column({ type: 'varchar', nullable: true }) ridesTricycle: string;
  @Column({ type: 'varchar', nullable: true }) percentage: string;

  // Status
  @Column({
    type: 'tinyint',
    default: 1,
    comment: '0->Inactive,1->Active',
  })
  status: number;

  // Student
  @Column({ type: 'bigint', nullable: true })
  studentId: number;

  @ManyToOne(() => Student, { nullable: true, onDelete: 'SET NULL' })
  @JoinColumn({ name: 'studentId' })
  student: Student;

  // Created By
  @Column({ type: 'bigint', nullable: true })
  createdBy: number;

  @ManyToOne(() => UserMaster, { nullable: true, onDelete: 'SET NULL' })
  @JoinColumn({ name: 'createdBy' })
  createdByUser: UserMaster;

  // Updated By
  @Column({ type: 'bigint', nullable: true })
  updatedBy: number;

  @ManyToOne(() => UserMaster, { nullable: true, onDelete: 'SET NULL' })
  @JoinColumn({ name: 'updatedBy' })
  updatedByUser: UserMaster;

  // Created At
  @CreateDateColumn({
    type: 'timestamp',
    default: () => 'CURRENT_TIMESTAMP',
  })
  createdAt: Date;

  // Updated At
  @UpdateDateColumn({
    type: 'timestamp',
    default: () => 'CURRENT_TIMESTAMP',
    onUpdate: 'CURRENT_TIMESTAMP',
  })
  updatedAt: Date;
}

@Entity({ name: 'cpsfinemotorcognition' })
export class CpsFineMotorCognition extends Base {
  @Column({ type: 'varchar', nullable: true }) maturePincerGrasp: string;
  @Column({ type: 'varchar', nullable: true }) scribbles: string;
  @Column({ type: 'varchar', nullable: true }) copiesCircle: string;
  @Column({ type: 'varchar', nullable: true }) identifiesBodyParts: string;
  @Column({ type: 'varchar', nullable: true }) tellsAddress: string;
  @Column({ type: 'varchar', nullable: true }) percentage: string;

  // Status
  @Column({
    type: 'tinyint',
    default: 1,
    comment: '0->Inactive,1->Active',
  })
  status: number;

  // Student
  @Column({ type: 'bigint', nullable: true })
  studentId: number;

  @ManyToOne(() => Student, { nullable: true, onDelete: 'SET NULL' })
  @JoinColumn({ name: 'studentId' })
  student: Student;

  // Created By
  @Column({ type: 'bigint', nullable: true })
  createdBy: number;

  @ManyToOne(() => UserMaster, { nullable: true, onDelete: 'SET NULL' })
  @JoinColumn({ name: 'createdBy' })
  createdByUser: UserMaster;

  // Updated By
  @Column({ type: 'bigint', nullable: true })
  updatedBy: number;

  @ManyToOne(() => UserMaster, { nullable: true, onDelete: 'SET NULL' })
  @JoinColumn({ name: 'updatedBy' })
  updatedByUser: UserMaster;

  // Created At
  @CreateDateColumn({
    type: 'timestamp',
    default: () => 'CURRENT_TIMESTAMP',
  })
  createdAt: Date;

  // Updated At
  @UpdateDateColumn({
    type: 'timestamp',
    default: () => 'CURRENT_TIMESTAMP',
    onUpdate: 'CURRENT_TIMESTAMP',
  })
  updatedAt: Date;
}

@Entity({ name: 'cpslanguage' })
export class CpsLanguage extends Base {
  @Column({ type: 'varchar', nullable: true }) babbling: string;
  @Column({ type: 'varchar', nullable: true }) disyllables: string;
  @Column({ type: 'varchar', nullable: true }) twoThreeWordSentences: string;
  @Column({ type: 'varchar', nullable: true }) knowsFullNameGender: string;
  @Column({ type: 'varchar', nullable: true }) tellsStoryPoem: string;
  @Column({ type: 'varchar', nullable: true }) askMeaningOfWords: string;
  @Column({ type: 'varchar', nullable: true }) percentage: string;

  // Status
  @Column({
    type: 'tinyint',
    default: 1,
    comment: '0->Inactive,1->Active',
  })
  status: number;

  // Student
  @Column({ type: 'bigint', nullable: true })
  studentId: number;

  @ManyToOne(() => Student, { nullable: true, onDelete: 'SET NULL' })
  @JoinColumn({ name: 'studentId' })
  student: Student;

  // Created By
  @Column({ type: 'bigint', nullable: true })
  createdBy: number;

  @ManyToOne(() => UserMaster, { nullable: true, onDelete: 'SET NULL' })
  @JoinColumn({ name: 'createdBy' })
  createdByUser: UserMaster;

  // Updated By
  @Column({ type: 'bigint', nullable: true })
  updatedBy: number;

  @ManyToOne(() => UserMaster, { nullable: true, onDelete: 'SET NULL' })
  @JoinColumn({ name: 'updatedBy' })
  updatedByUser: UserMaster;

  // Created At
  @CreateDateColumn({
    type: 'timestamp',
    default: () => 'CURRENT_TIMESTAMP',
  })
  createdAt: Date;

  // Updated At
  @UpdateDateColumn({
    type: 'timestamp',
    default: () => 'CURRENT_TIMESTAMP',
    onUpdate: 'CURRENT_TIMESTAMP',
  })
  updatedAt: Date;
}

/* -------------------- Social & Self-help -------------------- */

@Entity({ name: 'cpssocialdevelopment' })
export class CpsSocialDevelopment extends Base {
  @Column({ type: 'varchar', nullable: true }) socialSmile: string;
  @Column({ type: 'varchar', nullable: true }) recognisesMother: string;
  @Column({ type: 'varchar', nullable: true }) pretendPlay: string;
  @Column({ type: 'varchar', nullable: true }) associativePlay: string;
  @Column({ type: 'varchar', nullable: true }) percentage: string;

  // Status
  @Column({
    type: 'tinyint',
    default: 1,
    comment: '0->Inactive,1->Active',
  })
  status: number;

  // Student
  @Column({ type: 'bigint', nullable: true })
  studentId: number;

  @ManyToOne(() => Student, { nullable: true, onDelete: 'SET NULL' })
  @JoinColumn({ name: 'studentId' })
  student: Student;

  // Created By
  @Column({ type: 'bigint', nullable: true })
  createdBy: number;

  @ManyToOne(() => UserMaster, { nullable: true, onDelete: 'SET NULL' })
  @JoinColumn({ name: 'createdBy' })
  createdByUser: UserMaster;

  // Updated By
  @Column({ type: 'bigint', nullable: true })
  updatedBy: number;

  @ManyToOne(() => UserMaster, { nullable: true, onDelete: 'SET NULL' })
  @JoinColumn({ name: 'updatedBy' })
  updatedByUser: UserMaster;

  // Created At
  @CreateDateColumn({
    type: 'timestamp',
    default: () => 'CURRENT_TIMESTAMP',
  })
  createdAt: Date;

  // Updated At
  @UpdateDateColumn({
    type: 'timestamp',
    default: () => 'CURRENT_TIMESTAMP',
    onUpdate: 'CURRENT_TIMESTAMP',
  })
  updatedAt: Date;
}

@Entity({ name: 'cpsselfhelp' })
export class CpsSelfHelp extends Base {
  @Column({ type: 'varchar', nullable: true }) feedsIndependently: string;
  @Column({ type: 'varchar', nullable: true }) brushesTeeth: string;
  @Column({ type: 'varchar', nullable: true }) bowelControl: string;
  @Column({ type: 'varchar', nullable: true }) bladderControl: string;
  @Column({ type: 'varchar', nullable: true }) dressesSelf: string;
  @Column({ type: 'varchar', nullable: true }) percentage: string;

  // Status
  @Column({
    type: 'tinyint',
    default: 1,
    comment: '0->Inactive,1->Active',
  })
  status: number;

  // Student
  @Column({ type: 'bigint', nullable: true })
  studentId: number;

  @ManyToOne(() => Student, { nullable: true, onDelete: 'SET NULL' })
  @JoinColumn({ name: 'studentId' })
  student: Student;

  // Created By
  @Column({ type: 'bigint', nullable: true })
  createdBy: number;

  @ManyToOne(() => UserMaster, { nullable: true, onDelete: 'SET NULL' })
  @JoinColumn({ name: 'createdBy' })
  createdByUser: UserMaster;

  // Updated By
  @Column({ type: 'bigint', nullable: true })
  updatedBy: number;

  @ManyToOne(() => UserMaster, { nullable: true, onDelete: 'SET NULL' })
  @JoinColumn({ name: 'updatedBy' })
  updatedByUser: UserMaster;

  // Created At
  @CreateDateColumn({
    type: 'timestamp',
    default: () => 'CURRENT_TIMESTAMP',
  })
  createdAt: Date;

  // Updated At
  @UpdateDateColumn({
    type: 'timestamp',
    default: () => 'CURRENT_TIMESTAMP',
    onUpdate: 'CURRENT_TIMESTAMP',
  })
  updatedAt: Date;
}

/* -------------------- Medical & Family -------------------- */

@Entity({ name: 'cpsmedicalhistory' })
export class CpsMedicalHistory extends Base {
  @Column({ type: 'varchar', nullable: true })
  currentPastMedicalConditions: string;
  @Column({ type: 'varchar', nullable: true }) allergies: string;
  @Column({ type: 'varchar', nullable: true }) majorIllnesses: string;
  @Column({ type: 'varchar', nullable: true })
  frequentColdFeverEarInfections: string;
  @Column({ type: 'varchar', nullable: true })
  previousTreatmentsMedications: string;
  @Column({ type: 'json', nullable: true }) diagnosedDisabilities: any;
  @Column({ type: 'varchar', nullable: true }) percentage: string;

  // Status
  @Column({
    type: 'tinyint',
    default: 1,
    comment: '0->Inactive,1->Active',
  })
  status: number;

  // Student
  @Column({ type: 'bigint', nullable: true })
  studentId: number;

  @ManyToOne(() => Student, { nullable: true, onDelete: 'SET NULL' })
  @JoinColumn({ name: 'studentId' })
  student: Student;

  // Created By
  @Column({ type: 'bigint', nullable: true })
  createdBy: number;

  @ManyToOne(() => UserMaster, { nullable: true, onDelete: 'SET NULL' })
  @JoinColumn({ name: 'createdBy' })
  createdByUser: UserMaster;

  // Updated By
  @Column({ type: 'bigint', nullable: true })
  updatedBy: number;

  @ManyToOne(() => UserMaster, { nullable: true, onDelete: 'SET NULL' })
  @JoinColumn({ name: 'updatedBy' })
  updatedByUser: UserMaster;

  // Created At
  @CreateDateColumn({
    type: 'timestamp',
    default: () => 'CURRENT_TIMESTAMP',
  })
  createdAt: Date;

  // Updated At
  @UpdateDateColumn({
    type: 'timestamp',
    default: () => 'CURRENT_TIMESTAMP',
    onUpdate: 'CURRENT_TIMESTAMP',
  })
  updatedAt: Date;
}

@Entity({ name: 'cpsfamilyhistory' })
export class CpsFamilyHistory extends Base {
  @Column({ type: 'varchar', nullable: true }) familyType: string;
  @Column({ type: 'varchar', nullable: true }) socioeconomicStatus: string;
  @Column({ type: 'varchar', nullable: true }) historyOfIllness: string;
  @Column({ type: 'int', nullable: true }) numberOfSiblings: number;
  @Column({ type: 'varchar', nullable: true }) primaryCaregivers: string;
  @Column({ type: 'varchar', nullable: true })
  familyHistorySpeechHearingDevDelay: string;
  @Column({ type: 'varchar', nullable: true }) consanguinity: string;
  @Column({ type: 'mediumtext', nullable: true }) familyGenogram: string;
  @Column({ type: 'varchar', nullable: true }) percentage: string;

  // Status
  @Column({
    type: 'tinyint',
    default: 1,
    comment: '0->Inactive,1->Active',
  })
  status: number;

  // Student
  @Column({ type: 'bigint', nullable: true })
  studentId: number;

  @ManyToOne(() => Student, { nullable: true, onDelete: 'SET NULL' })
  @JoinColumn({ name: 'studentId' })
  student: Student;

  // Created By
  @Column({ type: 'bigint', nullable: true })
  createdBy: number;

  @ManyToOne(() => UserMaster, { nullable: true, onDelete: 'SET NULL' })
  @JoinColumn({ name: 'createdBy' })
  createdByUser: UserMaster;

  // Updated By
  @Column({ type: 'bigint', nullable: true })
  updatedBy: number;

  @ManyToOne(() => UserMaster, { nullable: true, onDelete: 'SET NULL' })
  @JoinColumn({ name: 'updatedBy' })
  updatedByUser: UserMaster;

  // Created At
  @CreateDateColumn({
    type: 'timestamp',
    default: () => 'CURRENT_TIMESTAMP',
  })
  createdAt: Date;

  // Updated At
  @UpdateDateColumn({
    type: 'timestamp',
    default: () => 'CURRENT_TIMESTAMP',
    onUpdate: 'CURRENT_TIMESTAMP',
  })
  updatedAt: Date;
}

/* -------------------- Social Environment & Scholastic -------------------- */

@Entity({ name: 'cpssocialenvironmentalhistory' })
export class CpsSocialEnvironmentalHistory extends Base {
  @Column({ type: 'varchar', nullable: true }) peerRelationships: string;
  @Column({ type: 'varchar', nullable: true }) interactionWithAdults: string;
  @Column({ type: 'varchar', nullable: true }) behavioralIssues: string;
  @Column({ type: 'varchar', nullable: true }) interestsAndHobbies: string;
  @Column({ type: 'varchar', nullable: true }) sleepingHabits: string;
  @Column({ type: 'varchar', nullable: true }) screenTime: string;
  @Column({ type: 'varchar', nullable: true }) adaptabilityToChanges: string;

  @Column({ type: 'varchar', nullable: true }) percentage: string;

  // Status
  @Column({
    type: 'tinyint',
    default: 1,
    comment: '0->Inactive,1->Active',
  })
  status: number;

  // Student
  @Column({ type: 'bigint', nullable: true })
  studentId: number;

  @ManyToOne(() => Student, { nullable: true, onDelete: 'SET NULL' })
  @JoinColumn({ name: 'studentId' })
  student: Student;

  // Created By
  @Column({ type: 'bigint', nullable: true })
  createdBy: number;

  @ManyToOne(() => UserMaster, { nullable: true, onDelete: 'SET NULL' })
  @JoinColumn({ name: 'createdBy' })
  createdByUser: UserMaster;

  // Updated By
  @Column({ type: 'bigint', nullable: true })
  updatedBy: number;

  @ManyToOne(() => UserMaster, { nullable: true, onDelete: 'SET NULL' })
  @JoinColumn({ name: 'updatedBy' })
  updatedByUser: UserMaster;

  // Created At
  @CreateDateColumn({
    type: 'timestamp',
    default: () => 'CURRENT_TIMESTAMP',
  })
  createdAt: Date;

  // Updated At
  @UpdateDateColumn({
    type: 'timestamp',
    default: () => 'CURRENT_TIMESTAMP',
    onUpdate: 'CURRENT_TIMESTAMP',
  })
  updatedAt: Date;
}

/* -------------------- Scholastic & Play -------------------- */

@Entity({ name: 'cpsscholastichistory' })
export class CpsScholasticHistory extends Base {
  @Column({ type: 'varchar', nullable: true }) typeOfSchool: string;
  @Column({ type: 'varchar', nullable: true }) ageOfEntry: string;
  @Column({ type: 'text', nullable: true }) schoolingDetails: string;
  @Column({ type: 'varchar', nullable: true }) scholasticPerformance: string;
  @Column({ type: 'varchar', nullable: true }) attendance: string;
  @Column({ type: 'json', nullable: true }) reasonsForIrregularity: any;
  @Column({ type: 'varchar', nullable: true }) percentage: string;

  // Status
  @Column({
    type: 'tinyint',
    default: 1,
    comment: '0->Inactive,1->Active',
  })
  status: number;

  // Student
  @Column({ type: 'bigint', nullable: true })
  studentId: number;

  @ManyToOne(() => Student, { nullable: true, onDelete: 'SET NULL' })
  @JoinColumn({ name: 'studentId' })
  student: Student;

  // Created By
  @Column({ type: 'bigint', nullable: true })
  createdBy: number;

  @ManyToOne(() => UserMaster, { nullable: true, onDelete: 'SET NULL' })
  @JoinColumn({ name: 'createdBy' })
  createdByUser: UserMaster;

  // Updated By
  @Column({ type: 'bigint', nullable: true })
  updatedBy: number;

  @ManyToOne(() => UserMaster, { nullable: true, onDelete: 'SET NULL' })
  @JoinColumn({ name: 'updatedBy' })
  updatedByUser: UserMaster;

  // Created At
  @CreateDateColumn({
    type: 'timestamp',
    default: () => 'CURRENT_TIMESTAMP',
  })
  createdAt: Date;

  // Updated At
  @UpdateDateColumn({
    type: 'timestamp',
    default: () => 'CURRENT_TIMESTAMP',
    onUpdate: 'CURRENT_TIMESTAMP',
  })
  updatedAt: Date;
}

@Entity({ name: 'cpsplayhistory' })
export class CpsPlayHistory extends Base {
  @Column({ type: 'varchar', nullable: true }) playBehaviour: string;
  @Column({ type: 'varchar', nullable: true }) playPreference: string;
  @Column({ type: 'varchar', nullable: true }) knowledgeOfGames: string;
  @Column({ type: 'varchar', nullable: true }) behaviourInGroup: string;
  @Column({ type: 'text', nullable: true }) playPreferenceNote: string;

  @Column({ type: 'text', nullable: true }) specialLikesDislikes: string;

  @Column({ type: 'varchar', nullable: true }) percentage: string;

  // Status
  @Column({
    type: 'tinyint',
    default: 1,
    comment: '0->Inactive,1->Active',
  })
  status: number;

  // Student
  @Column({ type: 'bigint', nullable: true })
  studentId: number;

  @ManyToOne(() => Student, { nullable: true, onDelete: 'SET NULL' })
  @JoinColumn({ name: 'studentId' })
  student: Student;

  // Created By
  @Column({ type: 'bigint', nullable: true })
  createdBy: number;

  @ManyToOne(() => UserMaster, { nullable: true, onDelete: 'SET NULL' })
  @JoinColumn({ name: 'createdBy' })
  createdByUser: UserMaster;

  // Updated By
  @Column({ type: 'bigint', nullable: true })
  updatedBy: number;

  @ManyToOne(() => UserMaster, { nullable: true, onDelete: 'SET NULL' })
  @JoinColumn({ name: 'updatedBy' })
  updatedByUser: UserMaster;

  // Created At
  @CreateDateColumn({
    type: 'timestamp',
    default: () => 'CURRENT_TIMESTAMP',
  })
  createdAt: Date;

  // Updated At
  @UpdateDateColumn({
    type: 'timestamp',
    default: () => 'CURRENT_TIMESTAMP',
    onUpdate: 'CURRENT_TIMESTAMP',
  })
  updatedAt: Date;
}

/* -------------------- General Observation & Diagnosis -------------------- */

@Entity({ name: 'cpsgeneralobservation' })
export class CpsGeneralObservation extends Base {
  @Column({ type: 'text', nullable: true }) generalAppearanceBehaviour: string;
  @Column({ type: 'text', nullable: true })
  spontaneousMobilityActivityLevel: string;
  @Column({ type: 'text', nullable: true }) speech: string;
  @Column({ type: 'text', nullable: true }) affectiveBehavior: string;
  @Column({ type: 'text', nullable: true })
  attentionSpanDistractibility: string;
  @Column({ type: 'text', nullable: true }) intellectualCapacity: string;
  @Column({ type: 'text', nullable: true }) motivationalInsight: string;
  @Column({ type: 'varchar', nullable: true }) percentage: string;

  // Status
  @Column({
    type: 'tinyint',
    default: 1,
    comment: '0->Inactive,1->Active',
  })
  status: number;

  // Student
  @Column({ type: 'bigint', nullable: true })
  studentId: number;

  @ManyToOne(() => Student, { nullable: true, onDelete: 'SET NULL' })
  @JoinColumn({ name: 'studentId' })
  student: Student;

  // Created By
  @Column({ type: 'bigint', nullable: true })
  createdBy: number;

  @ManyToOne(() => UserMaster, { nullable: true, onDelete: 'SET NULL' })
  @JoinColumn({ name: 'createdBy' })
  createdByUser: UserMaster;

  // Updated By
  @Column({ type: 'bigint', nullable: true })
  updatedBy: number;

  @ManyToOne(() => UserMaster, { nullable: true, onDelete: 'SET NULL' })
  @JoinColumn({ name: 'updatedBy' })
  updatedByUser: UserMaster;

  // Created At
  @CreateDateColumn({
    type: 'timestamp',
    default: () => 'CURRENT_TIMESTAMP',
  })
  createdAt: Date;

  // Updated At
  @UpdateDateColumn({
    type: 'timestamp',
    default: () => 'CURRENT_TIMESTAMP',
    onUpdate: 'CURRENT_TIMESTAMP',
  })
  updatedAt: Date;
}

@Entity({ name: 'cpsdiagnosis' })
export class CpsDiagnosis extends Base {
  @Column({ type: 'text', nullable: true }) diagnosticFormulation: string;
  @Column({ type: 'text', nullable: true }) diagnosis: string;
  @Column({ type: 'text', nullable: true }) recommendation: string;
  @Column({ type: 'varchar', nullable: true }) percentage: string;
  @Column({ type: 'text', nullable: true }) notes: string;
  @Column({ type: 'varchar', nullable: true }) psychometricReport: string;

  // Status
  @Column({
    type: 'tinyint',
    default: 1,
    comment: '0->Inactive,1->Active',
  })
  status: number;

  // Student
  @Column({ type: 'bigint', nullable: true })
  studentId: number;

  @ManyToOne(() => Student, { nullable: true, onDelete: 'SET NULL' })
  @JoinColumn({ name: 'studentId' })
  student: Student;

  // Created By
  @Column({ type: 'bigint', nullable: true })
  createdBy: number;

  @ManyToOne(() => UserMaster, { nullable: true, onDelete: 'SET NULL' })
  @JoinColumn({ name: 'createdBy' })
  createdByUser: UserMaster;

  // Updated By
  @Column({ type: 'bigint', nullable: true })
  updatedBy: number;

  @ManyToOne(() => UserMaster, { nullable: true, onDelete: 'SET NULL' })
  @JoinColumn({ name: 'updatedBy' })
  updatedByUser: UserMaster;

  // Created At
  @CreateDateColumn({
    type: 'timestamp',
    default: () => 'CURRENT_TIMESTAMP',
  })
  createdAt: Date;

  // Updated At
  @UpdateDateColumn({
    type: 'timestamp',
    default: () => 'CURRENT_TIMESTAMP',
    onUpdate: 'CURRENT_TIMESTAMP',
  })
  updatedAt: Date;
}
