import { Entity, Column, ManyToOne, JoinColumn } from 'typeorm';
import { Base } from 'src/modules/base';
import { Student } from './student.entity';
import { UserMaster } from 'src/modules/users/entities/user.entity';

@Entity({ name: 'student_case_manager_mapping' })
export class StudentCaseManagerMapping extends Base {
  @ManyToOne(() => Student, { nullable: false })
  @JoinColumn({ name: 'studentId' })
  student: Student;

  @ManyToOne(() => UserMaster, { nullable: false })
  @JoinColumn({ name: 'caseManagerId' })
  caseManager: UserMaster;

  @Column({
    type: 'tinyint',
    default: 1,
    comment: '0->Inactive (Past Manager), 1->Active (Current Manager)',
  })
  status: number;

  @ManyToOne(() => UserMaster, { nullable: true })
  @JoinColumn({ name: 'assignedById' })
  assignedBy: UserMaster | null;
}
