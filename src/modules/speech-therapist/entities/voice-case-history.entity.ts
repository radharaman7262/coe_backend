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

@Entity({ name: 'voicecasehistoryvoicespecific' })
export class VoiceCaseHistoryVoiceSpecific {
  @Column({ primary: true, type: 'bigint', generated: 'increment' })
  id: number;

  @Column({ type: 'json', nullable: true })
  onsetOfVoiceIssue: any;

  @Column({ type: 'json', nullable: true })
  durationOfSymptoms: any;

  @Column({ type: 'json', nullable: true })
  course: any;

  @Column({ type: 'json', nullable: true })
  natureOfConcern: any;

  @Column({ type: 'json', nullable: true })
  associatedSymptoms: any;

  @Column({ type: 'json', nullable: true })
  vocalMisuseAbuseHabits: any;

  @Column({ type: 'json', nullable: true })
  medicalHistory: any;

  @Column({ type: 'json', nullable: true })
  developmentalConcernsComorbidities: any;

  @Column({ type: 'json', nullable: true })
  familyHistoryVoiceHearingSpeechIssues: any;

  @Column({ type: 'json', nullable: true })
  hearingStatus: any;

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
