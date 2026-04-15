import {
  Entity,
  Column,
  ManyToOne,
  JoinColumn,
  CreateDateColumn,
  UpdateDateColumn,
} from 'typeorm';
import { Student } from 'src/modules/students/entities/student.entity';
import { UserMaster } from 'src/modules/users/entities/user.entity';

@Entity({ name: 'cpshomeenvironment' })
export class CpsHomeEnvironment {
  @Column({ primary: true, type: 'bigint', generated: 'increment' })
  id: number;

  @Column({ type: 'varchar', nullable: true })
  familyDynamics: string;

  @Column({ type: 'varchar', nullable: true })
  childExpectation: string;
  @Column({ type: 'varchar', length: 250, nullable: true })
  parental: string;

  @Column({ type: 'varchar', length: 250, nullable: true })
  consistency: string;

  @Column({ type: 'varchar', length: 250, nullable: true })
  discipline: string;

  @Column({ type: 'varchar', length: 250, nullable: true })
  approval: string;

  @Column({ type: 'varchar', length: 250, nullable: true })
  protectiveness: string;

  @Column({ type: 'varchar', length: 250, nullable: true })
  deviance: string;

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
