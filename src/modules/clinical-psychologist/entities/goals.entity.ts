import { DurationMaster } from 'src/modules/admin/entities/duration.entity';
import { LevelMaster } from 'src/modules/admin/entities/level.entity';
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
  // Length of behaviour column is increased to 1024 as per new requirement to accomodate more text in behaviour column.
  @Column({ type: 'varchar', length: 1024, nullable: true })
  behaviour: string;

  @Column({ type: 'varchar', length: 255, nullable: true })
  accuracy: string;

  @ManyToOne(() => LevelMaster)
  @JoinColumn({ name: 'levelId' })
  levelId: LevelMaster;

  @ManyToOne(() => DurationMaster)
  @JoinColumn({ name: 'durationId' })
  durationId: DurationMaster;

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
