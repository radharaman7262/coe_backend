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

@Entity({ name: 'clpspeecharticulation' })
export class ClpSpeechArticulation {
  @Column({ primary: true, type: 'bigint', generated: 'increment' })
  id: number;

  @Column({ type: 'json', nullable: true })
  speechIntelligibility: any;

  @Column({ type: 'json', nullable: true })
  articulationErrors: any;

  @Column({ type: 'json', nullable: true })
  specificErrorSounds: any;

  @Column({ type: 'json', nullable: true })
  compensatoryArticulationPatterns: any;

  @Column({ type: 'json', nullable: true })
  nasalEmission: any;

  @Column({ type: 'json', nullable: true })
  pressureConsonantProduction: any;

  @Column({ type: 'json', nullable: true })
  oralNasalContrastTesting: any;

  @Column({ type: 'float', default: 0 })
  percentage: number;

  @Column({
    type: 'int',
    default: 1,
    comment: '0->Inactive,1->Active',
  })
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
