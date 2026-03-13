import { Student } from 'src/modules/students/entities/student.entity';
import { UserMaster } from 'src/modules/users/entities/user.entity';
import {
  Entity,
  Column,
  ManyToOne,
  JoinColumn,
  CreateDateColumn,
  UpdateDateColumn,
} from 'typeorm';

@Entity({ name: 'gslsensoryprofileobserved' })
export class GslSensoryProfileObserved {
  @Column({ primary: true, type: 'bigint', generated: 'increment' })
  id: number;

  @Column({ type: 'json', nullable: true })
  auditory: any;

  @Column({ type: 'json', nullable: true })
  visual: any;

  @Column({ type: 'json', nullable: true })
  tactile: any;

  @Column({ type: 'json', nullable: true })
  vestibular: any;

  @Column({ type: 'json', nullable: true })
  oralSensory: any;

  @Column({ type: 'json', nullable: true })
  overstimulation: any;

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
}
