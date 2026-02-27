import { Entity, Column, ManyToOne, JoinColumn } from 'typeorm';
import { Base } from 'src/modules/base';
import { UserMaster } from 'src/modules/users/entities/user.entity';
import { Student } from 'src/modules/students/entities/student.entity';

/* -------------------- Personal History -------------------- */

@Entity({ name: 'cpsPerenatalBirthHistory' })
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

  @ManyToOne(() => Student)
  @JoinColumn({ name: 'studentId' })
  student: Student;

  @ManyToOne(() => UserMaster, { nullable: true })
  @JoinColumn({ name: 'createdBy' })
  createdBy: UserMaster | null;

  @ManyToOne(() => UserMaster, { nullable: true })
  @JoinColumn({ name: 'updatedBy' })
  updatedBy: UserMaster | null;
}

@Entity({ name: 'cpsNeonatalHistory' })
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

  @ManyToOne(() => Student)
  @JoinColumn({ name: 'studentId' })
  student: Student;

  @ManyToOne(() => UserMaster, { nullable: true })
  @JoinColumn({ name: 'createdBy' })
  createdBy: UserMaster | null;

  @ManyToOne(() => UserMaster, { nullable: true })
  @JoinColumn({ name: 'updatedBy' })
  updatedBy: UserMaster | null;
}

@Entity({ name: 'cpsPostNatalHistory' })
export class CpsPostNatalHistory extends Base {
  @Column({ type: 'varchar', nullable: true }) infections: string;
  @Column({ type: 'varchar', nullable: true }) jaundice: string;
  @Column({ type: 'varchar', nullable: true }) feedingIssues: string;
  @Column({ type: 'varchar', nullable: true }) headInjury: string;
  @Column({ type: 'text', nullable: true }) otherComplications: string;
  @Column({ type: 'varchar', nullable: true }) vaccination: string;
  @Column({ type: 'text', nullable: true }) chiefComplaints: string;

  @ManyToOne(() => Student)
  @JoinColumn({ name: 'studentId' })
  student: Student;

  @ManyToOne(() => UserMaster, { nullable: true })
  @JoinColumn({ name: 'createdBy' })
  createdBy: UserMaster | null;

  @ManyToOne(() => UserMaster, { nullable: true })
  @JoinColumn({ name: 'updatedBy' })
  updatedBy: UserMaster | null;
}

/* -------------------- Developmental History -------------------- */

@Entity({ name: 'cpsGrossMotor' })
export class CpsGrossMotor extends Base {
  @Column({ type: 'varchar', nullable: true }) neckHolding: string;
  @Column({ type: 'varchar', nullable: true }) standsAlone: string;
  @Column({ type: 'varchar', nullable: true }) walksAlone: string;
  @Column({ type: 'varchar', nullable: true }) runsWalksUpDown: string;
  @Column({ type: 'varchar', nullable: true }) ridesTricycle: string;

  @ManyToOne(() => Student)
  @JoinColumn({ name: 'studentId' })
  student: Student;

  @ManyToOne(() => UserMaster, { nullable: true })
  @JoinColumn({ name: 'createdBy' })
  createdBy: UserMaster | null;

  @ManyToOne(() => UserMaster, { nullable: true })
  @JoinColumn({ name: 'updatedBy' })
  updatedBy: UserMaster | null;
}

@Entity({ name: 'cpsFineMotorCognition' })
export class CpsFineMotorCognition extends Base {
  @Column({ type: 'varchar', nullable: true }) maturePincerGrasp: string;
  @Column({ type: 'varchar', nullable: true }) scribbles: string;
  @Column({ type: 'varchar', nullable: true }) copiesCircle: string;
  @Column({ type: 'varchar', nullable: true }) identifiesBodyParts: string;
  @Column({ type: 'varchar', nullable: true }) tellsAddress: string;

  @ManyToOne(() => Student)
  @JoinColumn({ name: 'studentId' })
  student: Student;

  @ManyToOne(() => UserMaster, { nullable: true })
  @JoinColumn({ name: 'createdBy' })
  createdBy: UserMaster | null;

  @ManyToOne(() => UserMaster, { nullable: true })
  @JoinColumn({ name: 'updatedBy' })
  updatedBy: UserMaster | null;
}

@Entity({ name: 'cpsLanguage' })
export class CpsLanguage extends Base {
  @Column({ type: 'varchar', nullable: true }) babbling: string;
  @Column({ type: 'varchar', nullable: true }) disyllables: string;
  @Column({ type: 'varchar', nullable: true }) twoThreeWordSentences: string;
  @Column({ type: 'varchar', nullable: true }) knowsFullNameGender: string;
  @Column({ type: 'varchar', nullable: true }) tellsStoryPoem: string;
  @Column({ type: 'varchar', nullable: true }) askMeaningOfWords: string;

  @ManyToOne(() => Student)
  @JoinColumn({ name: 'studentId' })
  student: Student;

  @ManyToOne(() => UserMaster, { nullable: true })
  @JoinColumn({ name: 'createdBy' })
  createdBy: UserMaster | null;

  @ManyToOne(() => UserMaster, { nullable: true })
  @JoinColumn({ name: 'updatedBy' })
  updatedBy: UserMaster | null;
}

/* -------------------- Social & Self-help -------------------- */

@Entity({ name: 'cpsSocialDevelopment' })
export class CpsSocialDevelopment extends Base {
  @Column({ type: 'varchar', nullable: true }) socialSmile: string;
  @Column({ type: 'varchar', nullable: true }) recognisesMother: string;
  @Column({ type: 'varchar', nullable: true }) pretendPlay: string;
  @Column({ type: 'varchar', nullable: true }) associativePlay: string;

  @ManyToOne(() => Student)
  @JoinColumn({ name: 'studentId' })
  student: Student;

  @ManyToOne(() => UserMaster, { nullable: true })
  @JoinColumn({ name: 'createdBy' })
  createdBy: UserMaster | null;

  @ManyToOne(() => UserMaster, { nullable: true })
  @JoinColumn({ name: 'updatedBy' })
  updatedBy: UserMaster | null;
}

@Entity({ name: 'cpsSelfHelp' })
export class CpsSelfHelp extends Base {
  @Column({ type: 'varchar', nullable: true }) feedsIndependently: string;
  @Column({ type: 'varchar', nullable: true }) brushesTeeth: string;
  @Column({ type: 'varchar', nullable: true }) bowelControl: string;
  @Column({ type: 'varchar', nullable: true }) bladderControl: string;
  @Column({ type: 'varchar', nullable: true }) dressesSelf: string;

  @ManyToOne(() => Student)
  @JoinColumn({ name: 'studentId' })
  student: Student;

  @ManyToOne(() => UserMaster, { nullable: true })
  @JoinColumn({ name: 'createdBy' })
  createdBy: UserMaster | null;

  @ManyToOne(() => UserMaster, { nullable: true })
  @JoinColumn({ name: 'updatedBy' })
  updatedBy: UserMaster | null;
}

/* -------------------- Medical & Family -------------------- */

@Entity({ name: 'cpsMedicalHistory' })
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

  @ManyToOne(() => Student)
  @JoinColumn({ name: 'studentId' })
  student: Student;

  @ManyToOne(() => UserMaster, { nullable: true })
  @JoinColumn({ name: 'createdBy' })
  createdBy: UserMaster | null;

  @ManyToOne(() => UserMaster, { nullable: true })
  @JoinColumn({ name: 'updatedBy' })
  updatedBy: UserMaster | null;
}

@Entity({ name: 'cpsFamilyHistory' })
export class CpsFamilyHistory extends Base {
  @Column({ type: 'varchar', nullable: true }) familyType: string;
  @Column({ type: 'varchar', nullable: true }) socioeconomicStatus: string;
  @Column({ type: 'varchar', nullable: true }) historyOfIllness: string;
  @Column({ type: 'int', nullable: true }) numberOfSiblings: number;
  @Column({ type: 'varchar', nullable: true }) primaryCaregivers: string;
  @Column({ type: 'varchar', nullable: true })
  familyHistorySpeechHearingDevDelay: string;
  @Column({ type: 'varchar', nullable: true }) consanguinity: string;
  @Column({ type: 'varchar', nullable: true }) familyGenogram: string;

  @ManyToOne(() => Student)
  @JoinColumn({ name: 'studentId' })
  student: Student;

  @ManyToOne(() => UserMaster, { nullable: true })
  @JoinColumn({ name: 'createdBy' })
  createdBy: UserMaster | null;

  @ManyToOne(() => UserMaster, { nullable: true })
  @JoinColumn({ name: 'updatedBy' })
  updatedBy: UserMaster | null;
}

/* -------------------- Social Environment & Scholastic -------------------- */

@Entity({ name: 'cpsSocialEnvironmentalHistory' })
export class CpsSocialEnvironmentalHistory extends Base {
  @Column({ type: 'varchar', nullable: true }) peerRelationships: string;
  @Column({ type: 'varchar', nullable: true }) interactionWithAdults: string;
  @Column({ type: 'varchar', nullable: true }) behavioralIssues: string;
  @Column({ type: 'varchar', nullable: true }) interestsAndHobbies: string;
  @Column({ type: 'varchar', nullable: true }) sleepingHabits: string;
  @Column({ type: 'varchar', nullable: true }) screenTime: string;
  @Column({ type: 'varchar', nullable: true }) adaptabilityToChanges: string;

  @ManyToOne(() => Student)
  @JoinColumn({ name: 'studentId' })
  student: Student;

  @ManyToOne(() => UserMaster, { nullable: true })
  @JoinColumn({ name: 'createdBy' })
  createdBy: UserMaster | null;

  @ManyToOne(() => UserMaster, { nullable: true })
  @JoinColumn({ name: 'updatedBy' })
  updatedBy: UserMaster | null;
}

/* -------------------- Scholastic & Play -------------------- */

@Entity({ name: 'cpsScholasticHistory' })
export class CpsScholasticHistory extends Base {
  @Column({ type: 'varchar', nullable: true }) typeOfSchool: string;
  @Column({ type: 'varchar', nullable: true }) ageOfEntry: string;
  @Column({ type: 'text', nullable: true }) schoolingDetails: string;
  @Column({ type: 'varchar', nullable: true }) scholasticPerformance: string;
  @Column({ type: 'varchar', nullable: true }) attendance: string;
  @Column({ type: 'json', nullable: true }) reasonsForIrregularity: any;

  @ManyToOne(() => Student)
  @JoinColumn({ name: 'studentId' })
  student: Student;

  @ManyToOne(() => UserMaster, { nullable: true })
  @JoinColumn({ name: 'createdBy' })
  createdBy: UserMaster | null;

  @ManyToOne(() => UserMaster, { nullable: true })
  @JoinColumn({ name: 'updatedBy' })
  updatedBy: UserMaster | null;
}

@Entity({ name: 'cpsPlayHistory' })
export class CpsPlayHistory extends Base {
  @Column({ type: 'varchar', nullable: true }) playBehaviour: string;
  @Column({ type: 'varchar', nullable: true }) playPreference: string;
  @Column({ type: 'varchar', nullable: true }) knowledgeOfGames: string;
  @Column({ type: 'varchar', nullable: true }) behaviourInGroup: string;
  @Column({ type: 'text', nullable: true }) specialLikesDislikes: string;

  @ManyToOne(() => Student)
  @JoinColumn({ name: 'studentId' })
  student: Student;

  @ManyToOne(() => UserMaster, { nullable: true })
  @JoinColumn({ name: 'createdBy' })
  createdBy: UserMaster | null;

  @ManyToOne(() => UserMaster, { nullable: true })
  @JoinColumn({ name: 'updatedBy' })
  updatedBy: UserMaster | null;
}

/* -------------------- General Observation & Diagnosis -------------------- */

@Entity({ name: 'cpsGeneralObservation' })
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

  @ManyToOne(() => Student)
  @JoinColumn({ name: 'studentId' })
  student: Student;

  @ManyToOne(() => UserMaster, { nullable: true })
  @JoinColumn({ name: 'createdBy' })
  createdBy: UserMaster | null;

  @ManyToOne(() => UserMaster, { nullable: true })
  @JoinColumn({ name: 'updatedBy' })
  updatedBy: UserMaster | null;
}

@Entity({ name: 'cpsDiagnosis' })
export class CpsDiagnosis extends Base {
  @Column({ type: 'text', nullable: true }) diagnosticFormulation: string;
  @Column({ type: 'text', nullable: true }) diagnosis: string;
  @Column({ type: 'text', nullable: true }) recommendation: string;

  @ManyToOne(() => Student)
  @JoinColumn({ name: 'studentId' })
  student: Student;

  @ManyToOne(() => UserMaster, { nullable: true })
  @JoinColumn({ name: 'createdBy' })
  createdBy: UserMaster | null;

  @ManyToOne(() => UserMaster, { nullable: true })
  @JoinColumn({ name: 'updatedBy' })
  updatedBy: UserMaster | null;
}

@Entity('cpsHomeEnvironment')
export class CpsHomeEnvironment extends Base {
  // -------- Parental Functioning --------

  @Column({
    type: 'enum',
    enum: ['Permissiveness', 'Rigidity'],
    nullable: true,
  })
  parentalPermissiveness: string;

  @Column({
    type: 'enum',
    enum: ['Consistency', 'Inconsistency'],
    nullable: true,
  })
  consistency: string;

  @Column({
    type: 'enum',
    enum: ['Strict', 'Liberal'],
    nullable: true,
  })
  discipline: string;

  @Column({
    type: 'enum',
    enum: ['Approval', 'Disapproval'],
    nullable: true,
  })
  approvalOfInterests: string;

  @Column({
    type: 'enum',
    enum: ['Protective', 'NonProtective', 'OverProtection'],
    nullable: true,
  })
  protectiveness: string;

  @Column({
    type: 'enum',
    enum: ['Tolerance', 'NonTolerance'],
    nullable: true,
  })
  toleranceOfDeviance: string;

  // -------- Expectations --------

  @Column({
    type: 'enum',
    enum: ['Pressure', 'Deprivation'],
    nullable: true,
  })
  expectationsFromChild: string;

  // -------- Text Area --------

  @Column({ type: 'text', nullable: true })
  familyDynamics: string;

  // -------- Common Fields --------

  @Column({ type: 'bigint' })
  studentId: number;

  @Column({ type: 'float', default: 0 })
  percentage: number;
}
