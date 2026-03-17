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

@Entity('casestudystudentmapping')
export class CaseStudyStudentMapping {
  @PrimaryGeneratedColumn({ type: 'bigint' })
  id: number;

  // Ref User
  @Column({ type: 'bigint', nullable: true })
  refUserId: number;

  @ManyToOne(() => UserMaster, { nullable: true, onDelete: 'SET NULL' })
  @JoinColumn({ name: 'refUserId' })
  refUser: UserMaster;

  // NICU (0->No, 1->Yes)
  @Column({
    type: 'tinyint',
    width: 1,
    nullable: true,
    comment: '0->No, 1->Yes',
  })
  nicu: number;

  // Duration
  @Column({ type: 'varchar', length: 255, nullable: true })
  duration: string;

  // Informant
  @Column({ type: 'varchar', length: 255, nullable: true })
  informant: string;

  // Mode of Assessment
  @Column({ type: 'varchar', length: 255, nullable: true })
  modeOfAssessment: string;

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
