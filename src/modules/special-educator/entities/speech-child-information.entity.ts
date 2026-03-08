import { Base } from 'src/modules/base';
import { Student } from 'src/modules/students/entities/student.entity';
import { UserMaster } from 'src/modules/users/entities/user.entity';
import { Entity, Column, ManyToOne, JoinColumn } from 'typeorm';

@Entity({ name: 'speechchildinformation' })
export class SpeechChildInformation extends Base {
  @Column({ type: 'varchar', length: 255, nullable: true })
  primaryConcern: string;

  @Column({ type: 'json', nullable: true })
  diagnosis: any;

  @Column({ type: 'varchar', length: 255, nullable: true })
  languageAtHome: string;

  @Column({ type: 'bigint' })
  studentId: number;

  @ManyToOne(() => Student)
  @JoinColumn({ name: 'studentId' })
  student: Student;

  @Column({ type: 'bigint', nullable: true })
  createdBy: number;

  @ManyToOne(() => UserMaster)
  @JoinColumn({ name: 'createdBy' })
  createdByUser: UserMaster;

  @Column({ type: 'bigint', nullable: true })
  updatedBy: number;

  @ManyToOne(() => UserMaster)
  @JoinColumn({ name: 'updatedBy' })
  updatedByUser: UserMaster;

  @Column({ type: 'int', default: 1 })
  status: number;
}
