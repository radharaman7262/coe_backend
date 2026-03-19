import { Base } from 'src/modules/base';
import { SubGoals } from 'src/modules/clinical-psychologist/entities/subgoals.entity';
import {
  RoleMaster,
  SpecializationMaster,
} from 'src/modules/roles/entities/role.entity';
import { Student } from 'src/modules/students/entities/student.entity';
import { UserMaster } from 'src/modules/users/entities/user.entity';
import { Entity, Column, ManyToOne, JoinColumn } from 'typeorm';

@Entity({ name: 'slottimemaster' })
export class SlotTimeMaster extends Base {
  @Column({ type: 'varchar', length: 255 })
  startTime: string;

  @Column({ type: 'varchar', length: 255 })
  endTime: string;

  @ManyToOne(() => RoleMaster, { nullable: true })
  @JoinColumn({ name: 'roleId' })
  role: RoleMaster | null;

  @ManyToOne(() => UserMaster, { nullable: true })
  @JoinColumn({ name: 'createdBy' })
  createdBy: UserMaster | null;

  @ManyToOne(() => UserMaster, { nullable: true })
  @JoinColumn({ name: 'updatedBy' })
  updatedBy: UserMaster | null;
}

@Entity({ name: 'slotbookingmaster' })
export class SlotBookingMaster extends Base {
  @ManyToOne(() => SlotTimeMaster)
  @JoinColumn({ name: 'slotId' })
  slot: SlotTimeMaster;

  @ManyToOne(() => UserMaster)
  @JoinColumn({ name: 'userId' })
  user: UserMaster;

  @ManyToOne(() => Student)
  @JoinColumn({ name: 'studentId' })
  student: Student;

  @Column({ type: 'varchar', length: 255 })
  bookingDate: string;

  @Column({ type: 'text', nullable: true, default: null })
  notes: string | null;

  @Column({ type: 'varchar', length: 255, nullable: true, default: null })
  goal: string | null;

  @Column({ type: 'varchar', length: 255, nullable: true, default: null })
  subGoal: string | null;

  /**
   * inactive | done | rescheduled | booked
   */
  @Column({ type: 'varchar', length: 50 })
  status: string;

  @ManyToOne(() => UserMaster, { nullable: true })
  @JoinColumn({ name: 'createdBy' })
  createdBy: UserMaster | null;

  @ManyToOne(() => UserMaster, { nullable: true })
  @JoinColumn({ name: 'updatedBy' })
  updatedBy: UserMaster | null;

  //fromSpecializationId
  @Column({ type: 'int' })
  fromSpecializationId: number;

  @Column({ type: 'int' })
  toSpecializationId: number;

  @Column({
    type: 'tinyint',
    nullable: true,
    default: 1,
  })
  sessionType: number;

  @Column({
    type: 'tinyint',
    nullable: true,
    default: 1,
  })
  attendance: number;

  @Column({ type: 'text', nullable: true, default: null })
  remarks: string | null;
}

@Entity({ name: 'transfermapping' })
export class TransferMapping extends Base {
  /* -------------------- From (Clinical Psychologist) -------------------- */

  @ManyToOne(() => UserMaster)
  @JoinColumn({ name: 'fromId' })
  fromUser: UserMaster;

  /* -------------------- To (Mentor / Therapist / OT) -------------------- */

  @ManyToOne(() => UserMaster)
  @JoinColumn({ name: 'toId' })
  toUser: UserMaster;

  @ManyToOne(() => Student)
  @JoinColumn({ name: 'studentId' })
  student: Student;

  @Column({ type: 'varchar', length: 50 })
  status: string;

  @ManyToOne(() => UserMaster, { nullable: true })
  @JoinColumn({ name: 'createdBy' })
  createdBy: UserMaster | null;

  @ManyToOne(() => UserMaster, { nullable: true })
  @JoinColumn({ name: 'updatedBy' })
  updatedBy: UserMaster | null;

  @Column({ type: 'varchar', length: 50 })
  finalSubmit: string;

  @Column({ type: 'int' })
  fromSpecializationId: number;

  @Column({ type: 'int' })
  toSpecializationId: number;
}

@Entity({ name: 'formmaster' })
export class FormMaster extends Base {
  @Column({ type: 'varchar', length: 255, nullable: true })
  name: string;

  /* -------------------- DB Table Name -------------------- */

  @Column({ type: 'varchar', length: 255, nullable: true })
  tableName: string;

  @ManyToOne(() => SpecializationMaster, { nullable: true })
  @JoinColumn({ name: 'specializationId' })
  specialization: SpecializationMaster | null;

  /* -------------------- Parent Form (Self Reference) -------------------- */

  @Column({ nullable: true })
  parentId: number;

  @ManyToOne(() => FormMaster, { nullable: true })
  @JoinColumn({ name: 'parentId' })
  parent: FormMaster;

  @ManyToOne(() => UserMaster, { nullable: true })
  @JoinColumn({ name: 'createdBy' })
  createdBy: UserMaster | null;

  @ManyToOne(() => UserMaster, { nullable: true })
  @JoinColumn({ name: 'updatedBy' })
  updatedBy: UserMaster | null;

  @Column({ type: 'int' })
  priority: number;
}

@Entity({ name: 'formsteptracking' })
export class FormStepTracking extends Base {
  @ManyToOne(() => FormMaster)
  @JoinColumn({ name: 'formId' })
  form: FormMaster;

  @ManyToOne(() => Student)
  @JoinColumn({ name: 'studentId' })
  student: Student;

  /* -------------------- Status -------------------- */
  /**
   * 0 -> Inactive
   * 1 -> Active
   */
  @Column({ type: 'tinyint', default: 1 })
  status: number;

  @ManyToOne(() => UserMaster, { nullable: true })
  @JoinColumn({ name: 'createdBy' })
  createdBy: UserMaster | null;

  @ManyToOne(() => UserMaster, { nullable: true })
  @JoinColumn({ name: 'updatedBy' })
  updatedBy: UserMaster | null;
}

@Entity({ name: 'finalsubmitstatusmapping' })
export class FinalSubmitStatusMapping extends Base {
  @ManyToOne(() => UserMaster, { nullable: true })
  @JoinColumn({ name: 'userId' })
  user: UserMaster | null;

  @ManyToOne(() => Student, { nullable: true })
  @JoinColumn({ name: 'studentId' })
  student: Student | null;

  /* -------------------- Status -------------------- */
  /**
   * 0 -> Inactive
   * 1 -> Active
   */
  @Column({ type: 'tinyint', default: 1 })
  status: number;

  @ManyToOne(() => UserMaster, { nullable: true })
  @JoinColumn({ name: 'createdBy' })
  createdBy: UserMaster | null;

  @ManyToOne(() => UserMaster, { nullable: true })
  @JoinColumn({ name: 'updatedBy' })
  updatedBy: UserMaster | null;
}

@Entity({ name: 'slotgoalmapping' })
export class SlotGoalMapping extends Base {
  @ManyToOne(() => SlotBookingMaster, { nullable: true })
  @JoinColumn({ name: 'slotBookingId' })
  slotBookingId: SlotBookingMaster | null;

  @ManyToOne(() => SubGoals, { nullable: true })
  @JoinColumn({ name: 'subGoalId' })
  subGoalId: SubGoals | null;

  @ManyToOne(() => UserMaster, { nullable: true })
  @JoinColumn({ name: 'createdBy' })
  createdBy: UserMaster | null;

  @ManyToOne(() => UserMaster, { nullable: true })
  @JoinColumn({ name: 'updatedBy' })
  updatedBy: UserMaster | null;
}
