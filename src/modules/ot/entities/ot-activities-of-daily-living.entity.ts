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

@Entity({ name: 'otactivitiesofdailyliving' })
export class OtActivitiesOfDailyLiving {
  @Column({ primary: true, type: 'bigint', generated: 'increment' })
  id: number;

  @Column({ type: 'json', nullable: true })
  general: any;

  @Column({ type: 'text', nullable: true })
  comments: string;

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
