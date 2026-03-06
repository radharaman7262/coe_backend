import { Student } from 'src/modules/students/entities/student.entity';
import { UserMaster } from 'src/modules/users/entities/user.entity';
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
} from 'typeorm';

@Entity('goals')
export class Goals {
  @PrimaryGeneratedColumn({ type: 'bigint' })
  id: string;

  @Column({ type: 'varchar', length: 255, nullable: true })
  title: string;

  @Column({ type: 'json', nullable: true })
  subGoal: any;

  @Column({ type: 'varchar', length: 255, nullable: true })
  behaviour: string;

  @Column({ type: 'varchar', length: 255, nullable: true })
  accuracy: string;

  @Column({ type: 'varchar', length: 255, nullable: true })
  levelOfSupport: string;

  @Column({ type: 'varchar', length: 255, nullable: true })
  duration: string;

  @ManyToOne(() => Student)
  @JoinColumn({ name: 'studentId' })
  studentId: Student;

  @Column({ type: 'tinyint', default: 1, comment: '0->Inactive,1->Active' })
  status: number;

  @ManyToOne(() => UserMaster)
  @JoinColumn({ name: 'createdBy' })
  createdBy: UserMaster;

  @ManyToOne(() => UserMaster)
  @JoinColumn({ name: 'updatedBy' })
  updatedBy: UserMaster;
}
