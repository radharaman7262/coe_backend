import { Student } from 'src/modules/students/entities/student.entity';
import { UserMaster } from 'src/modules/users/entities/user.entity';
import {
  Entity,
  Column,
  ManyToOne,
  JoinColumn,
  CreateDateColumn,
  UpdateDateColumn,
  PrimaryGeneratedColumn,
} from 'typeorm';

@Entity({ name: 'otsensoryprocessing' })
export class OtSensoryProcessing {
  @Column({ primary: true, type: 'bigint', generated: 'increment' })
  id: number;

  @Column({ type: 'json', nullable: true })
  tactile: any;

  @Column({ type: 'json', nullable: true })
  vestibular: any;

  @Column({ type: 'json', nullable: true })
  proprioception: any;

  @Column({ type: 'json', nullable: true })
  auditory: any;

  @Column({ type: 'json', nullable: true })
  visual: any;

  @Column({ type: 'json', nullable: true })
  olfactory: any;

  @Column({ type: 'json', nullable: true })
  gustatory: any;

  @Column({ type: 'json', nullable: true })
  interoception: any;

  @Column({ type: 'text', nullable: true })
  additionalComments: string;

  @Column({ type: 'float', default: 0 })
  percentage: number;

  @Column({
    type: 'int',
    default: 1,
    comment: '0->Inactive,1->Active',
  })
  status: number;

  // Student
  @Column({ type: 'bigint' })
  studentId: number;

  @ManyToOne(() => Student)
  @JoinColumn({ name: 'studentId' })
  student: Student;

  // Created By
  @Column({ type: 'bigint', nullable: true })
  createdBy: number;

  @ManyToOne(() => UserMaster, { nullable: true })
  @JoinColumn({ name: 'createdBy' })
  createdByUser: UserMaster;

  // Updated By
  @Column({ type: 'bigint', nullable: true })
  updatedBy: number;

  @ManyToOne(() => UserMaster, { nullable: true })
  @JoinColumn({ name: 'updatedBy' })
  updatedByUser: UserMaster;

  @CreateDateColumn({
    type: 'timestamp',
    default: () => 'CURRENT_TIMESTAMP',
  })
  createdAt: Date;

  @UpdateDateColumn({
    type: 'timestamp',
    default: () => 'CURRENT_TIMESTAMP',
    onUpdate: 'CURRENT_TIMESTAMP',
  })
  updatedAt: Date;
}

@Entity({ name: 'otauditoryprocessing' })
export class OtAuditoryProcessing {
  @PrimaryGeneratedColumn({ type: 'bigint' })
  id: number;

  @Column({ type: 'json', nullable: true })
  data: any;

  @Column({ type: 'float', default: 0 })
  percentage: number;

  @Column({ type: 'int', default: 1 })
  status: number;

  @Column({ type: 'bigint' })
  studentId: number;

  @ManyToOne(() => Student)
  @JoinColumn({ name: 'studentId' })
  student: Student;

  @Column({ type: 'bigint', nullable: true })
  createdBy: number;

  @ManyToOne(() => UserMaster, { nullable: true })
  @JoinColumn({ name: 'createdBy' })
  createdByUser: UserMaster;

  @Column({ type: 'bigint', nullable: true })
  updatedBy: number;

  @ManyToOne(() => UserMaster, { nullable: true })
  @JoinColumn({ name: 'updatedBy' })
  updatedByUser: UserMaster;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}

@Entity({ name: 'otvisualprocessing' })
export class OtVisualProcessing {
  @PrimaryGeneratedColumn({ type: 'bigint' })
  id: number;

  @Column({ type: 'json', nullable: true })
  data: any;

  @Column({ type: 'float', default: 0 })
  percentage: number;

  @Column({ type: 'int', default: 1 })
  status: number;

  @Column({ type: 'bigint' })
  studentId: number;

  @ManyToOne(() => Student)
  @JoinColumn({ name: 'studentId' })
  student: Student;

  @Column({ type: 'bigint', nullable: true })
  createdBy: number;

  @ManyToOne(() => UserMaster, { nullable: true })
  @JoinColumn({ name: 'createdBy' })
  createdByUser: UserMaster;

  @Column({ type: 'bigint', nullable: true })
  updatedBy: number;

  @ManyToOne(() => UserMaster, { nullable: true })
  @JoinColumn({ name: 'updatedBy' })
  updatedByUser: UserMaster;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}

@Entity({ name: 'otvestibularprocessing' })
export class OtVestibularProcessing {
  @PrimaryGeneratedColumn({ type: 'bigint' })
  id: number;

  @Column({ type: 'json', nullable: true })
  data: any;

  @Column({ type: 'float', default: 0 })
  percentage: number;

  @Column({ type: 'int', default: 1 })
  status: number;

  @Column({ type: 'bigint' })
  studentId: number;

  @ManyToOne(() => Student)
  @JoinColumn({ name: 'studentId' })
  student: Student;

  @Column({ type: 'bigint', nullable: true })
  createdBy: number;

  @ManyToOne(() => UserMaster, { nullable: true })
  @JoinColumn({ name: 'createdBy' })
  createdByUser: UserMaster;

  @Column({ type: 'bigint', nullable: true })
  updatedBy: number;

  @ManyToOne(() => UserMaster, { nullable: true })
  @JoinColumn({ name: 'updatedBy' })
  updatedByUser: UserMaster;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
@Entity({ name: 'ottouchprocessing' })
export class OtTouchProcessing {
  @PrimaryGeneratedColumn({ type: 'bigint' })
  id: number;

  @Column({ type: 'json', nullable: true })
  data: any;

  @Column({ type: 'float', default: 0 })
  percentage: number;

  @Column({ type: 'int', default: 1 })
  status: number;

  @Column({ type: 'bigint' })
  studentId: number;

  @ManyToOne(() => Student)
  @JoinColumn({ name: 'studentId' })
  student: Student;

  @Column({ type: 'bigint', nullable: true })
  createdBy: number;

  @ManyToOne(() => UserMaster, { nullable: true })
  @JoinColumn({ name: 'createdBy' })
  createdByUser: UserMaster;

  @Column({ type: 'bigint', nullable: true })
  updatedBy: number;

  @ManyToOne(() => UserMaster, { nullable: true })
  @JoinColumn({ name: 'updatedBy' })
  updatedByUser: UserMaster;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
@Entity({ name: 'otmultisensoryprocessing' })
export class OtMultisensoryProcessing {
  @PrimaryGeneratedColumn({ type: 'bigint' })
  id: number;

  @Column({ type: 'json', nullable: true })
  data: any;

  @Column({ type: 'float', default: 0 })
  percentage: number;

  @Column({ type: 'int', default: 1 })
  status: number;

  @Column({ type: 'bigint' })
  studentId: number;

  @ManyToOne(() => Student)
  @JoinColumn({ name: 'studentId' })
  student: Student;

  @Column({ type: 'bigint', nullable: true })
  createdBy: number;

  @ManyToOne(() => UserMaster, { nullable: true })
  @JoinColumn({ name: 'createdBy' })
  createdByUser: UserMaster;

  @Column({ type: 'bigint', nullable: true })
  updatedBy: number;

  @ManyToOne(() => UserMaster, { nullable: true })
  @JoinColumn({ name: 'updatedBy' })
  updatedByUser: UserMaster;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
@Entity({ name: 'otoralsensoryprocessing' })
export class OtOralSensoryProcessing {
  @PrimaryGeneratedColumn({ type: 'bigint' })
  id: number;

  @Column({ type: 'json', nullable: true })
  data: any;

  @Column({ type: 'float', default: 0 })
  percentage: number;

  @Column({ type: 'int', default: 1 })
  status: number;

  @Column({ type: 'bigint' })
  studentId: number;

  @ManyToOne(() => Student)
  @JoinColumn({ name: 'studentId' })
  student: Student;

  @Column({ type: 'bigint', nullable: true })
  createdBy: number;

  @ManyToOne(() => UserMaster, { nullable: true })
  @JoinColumn({ name: 'createdBy' })
  createdByUser: UserMaster;

  @Column({ type: 'bigint', nullable: true })
  updatedBy: number;

  @ManyToOne(() => UserMaster, { nullable: true })
  @JoinColumn({ name: 'updatedBy' })
  updatedByUser: UserMaster;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
@Entity({ name: 'otendurancetoneprocessing' })
export class OtEnduranceToneProcessing {
  @PrimaryGeneratedColumn({ type: 'bigint' })
  id: number;

  @Column({ type: 'json', nullable: true })
  data: any;

  @Column({ type: 'float', default: 0 })
  percentage: number;

  @Column({ type: 'int', default: 1 })
  status: number;

  @Column({ type: 'bigint' })
  studentId: number;

  @ManyToOne(() => Student)
  @JoinColumn({ name: 'studentId' })
  student: Student;

  @Column({ type: 'bigint', nullable: true })
  createdBy: number;

  @ManyToOne(() => UserMaster, { nullable: true })
  @JoinColumn({ name: 'createdBy' })
  createdByUser: UserMaster;

  @Column({ type: 'bigint', nullable: true })
  updatedBy: number;

  @ManyToOne(() => UserMaster, { nullable: true })
  @JoinColumn({ name: 'updatedBy' })
  updatedByUser: UserMaster;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
@Entity({ name: 'otmodulationbodyposition' })
export class OtModulationBodyPosition {
  @PrimaryGeneratedColumn({ type: 'bigint' })
  id: number;

  @Column({ type: 'json', nullable: true })
  data: any;

  @Column({ type: 'float', default: 0 })
  percentage: number;

  @Column({ type: 'int', default: 1 })
  status: number;

  @Column({ type: 'bigint' })
  studentId: number;

  @ManyToOne(() => Student)
  @JoinColumn({ name: 'studentId' })
  student: Student;

  @Column({ type: 'bigint', nullable: true })
  createdBy: number;

  @ManyToOne(() => UserMaster, { nullable: true })
  @JoinColumn({ name: 'createdBy' })
  createdByUser: UserMaster;

  @Column({ type: 'bigint', nullable: true })
  updatedBy: number;

  @ManyToOne(() => UserMaster, { nullable: true })
  @JoinColumn({ name: 'updatedBy' })
  updatedByUser: UserMaster;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
@Entity({ name: 'otmodulationmovementactivity' })
export class OtModulationMovementActivity {
  @PrimaryGeneratedColumn({ type: 'bigint' })
  id: number;

  @Column({ type: 'json', nullable: true })
  data: any;

  @Column({ type: 'float', default: 0 })
  percentage: number;

  @Column({ type: 'int', default: 1 })
  status: number;

  @Column({ type: 'bigint' })
  studentId: number;

  @ManyToOne(() => Student)
  @JoinColumn({ name: 'studentId' })
  student: Student;

  @Column({ type: 'bigint', nullable: true })
  createdBy: number;

  @ManyToOne(() => UserMaster, { nullable: true })
  @JoinColumn({ name: 'createdBy' })
  createdByUser: UserMaster;

  @Column({ type: 'bigint', nullable: true })
  updatedBy: number;

  @ManyToOne(() => UserMaster, { nullable: true })
  @JoinColumn({ name: 'updatedBy' })
  updatedByUser: UserMaster;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
@Entity({ name: 'otmodulationsensoryemotional' })
export class OtModulationSensoryEmotional {
  @PrimaryGeneratedColumn({ type: 'bigint' })
  id: number;

  @Column({ type: 'json', nullable: true })
  data: any;

  @Column({ type: 'float', default: 0 })
  percentage: number;

  @Column({ type: 'int', default: 1 })
  status: number;

  @Column({ type: 'bigint' })
  studentId: number;

  @ManyToOne(() => Student)
  @JoinColumn({ name: 'studentId' })
  student: Student;

  @Column({ type: 'bigint', nullable: true })
  createdBy: number;

  @ManyToOne(() => UserMaster, { nullable: true })
  @JoinColumn({ name: 'createdBy' })
  createdByUser: UserMaster;

  @Column({ type: 'bigint', nullable: true })
  updatedBy: number;

  @ManyToOne(() => UserMaster, { nullable: true })
  @JoinColumn({ name: 'updatedBy' })
  updatedByUser: UserMaster;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
@Entity({ name: 'otmodulationvisualemotional' })
export class OtModulationVisualEmotional {
  @PrimaryGeneratedColumn({ type: 'bigint' })
  id: number;

  @Column({ type: 'json', nullable: true })
  data: any;

  @Column({ type: 'float', default: 0 })
  percentage: number;

  @Column({ type: 'int', default: 1 })
  status: number;

  @Column({ type: 'bigint' })
  studentId: number;

  @ManyToOne(() => Student)
  @JoinColumn({ name: 'studentId' })
  student: Student;

  @Column({ type: 'bigint', nullable: true })
  createdBy: number;

  @ManyToOne(() => UserMaster, { nullable: true })
  @JoinColumn({ name: 'createdBy' })
  createdByUser: UserMaster;

  @Column({ type: 'bigint', nullable: true })
  updatedBy: number;

  @ManyToOne(() => UserMaster, { nullable: true })
  @JoinColumn({ name: 'updatedBy' })
  updatedByUser: UserMaster;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
@Entity({ name: 'otemotionalsensoryresponses' })
export class OtEmotionalSensoryResponses {
  @PrimaryGeneratedColumn({ type: 'bigint' })
  id: number;

  @Column({ type: 'json', nullable: true })
  data: any;

  @Column({ type: 'float', default: 0 })
  percentage: number;

  @Column({ type: 'int', default: 1 })
  status: number;

  @Column({ type: 'bigint' })
  studentId: number;

  @ManyToOne(() => Student)
  @JoinColumn({ name: 'studentId' })
  student: Student;

  @Column({ type: 'bigint', nullable: true })
  createdBy: number;

  @ManyToOne(() => UserMaster, { nullable: true })
  @JoinColumn({ name: 'createdBy' })
  createdByUser: UserMaster;

  @Column({ type: 'bigint', nullable: true })
  updatedBy: number;

  @ManyToOne(() => UserMaster, { nullable: true })
  @JoinColumn({ name: 'updatedBy' })
  updatedByUser: UserMaster;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
@Entity({ name: 'otbehavioraloutcomes' })
export class OtBehavioralOutcomes {
  @PrimaryGeneratedColumn({ type: 'bigint' })
  id: number;

  @Column({ type: 'json', nullable: true })
  data: any;

  @Column({ type: 'float', default: 0 })
  percentage: number;

  @Column({ type: 'int', default: 1 })
  status: number;

  @Column({ type: 'bigint' })
  studentId: number;

  @ManyToOne(() => Student)
  @JoinColumn({ name: 'studentId' })
  student: Student;

  @Column({ type: 'bigint', nullable: true })
  createdBy: number;

  @ManyToOne(() => UserMaster, { nullable: true })
  @JoinColumn({ name: 'createdBy' })
  createdByUser: UserMaster;

  @Column({ type: 'bigint', nullable: true })
  updatedBy: number;

  @ManyToOne(() => UserMaster, { nullable: true })
  @JoinColumn({ name: 'updatedBy' })
  updatedByUser: UserMaster;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}

// Behaviour Emotions
@Entity({ name: 'otbehavioraloutcomesemotions' })
export class OtBehavioralOutcomesEmotions {
  @PrimaryGeneratedColumn({ type: 'bigint' })
  id: number;

  @Column({ type: 'json', nullable: true })
  data: any;

  @Column({ type: 'float', default: 0 })
  percentage: number;

  @Column({ type: 'int', default: 1 })
  status: number;

  @Column({ type: 'bigint' })
  studentId: number;

  @ManyToOne(() => Student)
  @JoinColumn({ name: 'studentId' })
  student: Student;

  @Column({ type: 'bigint', nullable: true })
  createdBy: number;

  @ManyToOne(() => UserMaster, { nullable: true })
  @JoinColumn({ name: 'createdBy' })
  createdByUser: UserMaster;

  @Column({ type: 'bigint', nullable: true })
  updatedBy: number;

  @ManyToOne(() => UserMaster, { nullable: true })
  @JoinColumn({ name: 'updatedBy' })
  updatedByUser: UserMaster;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
