import { Student } from 'src/modules/students/entities/student.entity';
import { UserMaster } from 'src/modules/users/entities/user.entity';
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
  CreateDateColumn,
  UpdateDateColumn,
} from 'typeorm';

@Entity('cpchildinformation')
export class CpChildInformation {
  @PrimaryGeneratedColumn('increment')
  id: number;

  // ========================
  // Child Information Fields
  // ========================

  @Column({ type: 'varchar', length: 255, nullable: true })
  referredBy: string;

  @Column({ type: 'varchar', length: 255, nullable: true })
  dateOfVisit: string;

  @Column({ type: 'varchar', length: 255, nullable: true })
  informantNameRelationship: string;

  @Column({ type: 'varchar', length: 255, nullable: true })
  reliabilityOfInformant: string;

  @Column({ type: 'text', nullable: true })
  chiefComplaints: string;

  @Column({ type: 'varchar', length: 255, nullable: true })
  ageWhenProblemRecognized: string;

  @Column({ type: 'varchar', length: 255, nullable: true })
  onset: string;

  @Column({ type: 'varchar', length: 255, nullable: true })
  course: string;

  @Column({ type: 'varchar', length: 255, nullable: true })
  progress: string;

  @Column({ type: 'text', nullable: true })
  predisposingFactors: string;

  @Column({ type: 'text', nullable: true })
  precipitatingFactors: string;

  @Column({ type: 'text', nullable: true })
  perpetuatingFactors: string;

  // ========================
  // Student Relation
  // ========================

  @Column({ type: 'bigint', nullable: false })
  studentId: number;

  @ManyToOne(() => Student, {
    nullable: false,
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'studentId' })
  student: Student;

  // ========================
  // Created By Relation
  // ========================

  @Column({ type: 'bigint', nullable: true })
  createdBy: number;

  @ManyToOne(() => UserMaster, {
    nullable: true,
    onDelete: 'SET NULL',
  })
  @JoinColumn({ name: 'createdBy' })
  createdByUser: UserMaster;

  // ========================
  // Updated By Relation
  // ========================

  @Column({ type: 'bigint', nullable: true })
  updatedBy: number;

  @ManyToOne(() => UserMaster, {
    nullable: true,
    onDelete: 'SET NULL',
  })
  @JoinColumn({ name: 'updatedBy' })
  updatedByUser: UserMaster;

  // ========================
  // Timestamps
  // ========================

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

  @Column({ type: 'varchar', length: 250, nullable: true })
  address: string;

  @Column({ type: 'varchar', length: 50, nullable: true })
  contact: string;

  @Column({ type: 'varchar', length: 50, nullable: true })
  fatherQualification: string;

  @Column({ type: 'varchar', length: 50, nullable: true })
  motherQualification: string;

  @Column({ type: 'varchar', length: 50, nullable: true })
  languageSpoken: string;

  @Column({ type: 'text', nullable: true })
  briefHistory: string;
}
