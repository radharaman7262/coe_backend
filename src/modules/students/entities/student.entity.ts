import { Base } from 'src/modules/base';
import { UserMaster } from 'src/modules/users/entities/user.entity';
import { Entity, Column, ManyToOne, JoinColumn } from 'typeorm';

@Entity({ name: 'gradeMaster' })
export class GradeMaster extends Base {
  @Column({ type: 'varchar', length: 255, nullable: true, default: null })
  name: string | null;

  @Column({ type: 'tinyint', default: 1 })
  status: number;

  @ManyToOne(() => UserMaster, { nullable: true })
  @JoinColumn({ name: 'createdBy' })
  createdBy: UserMaster | null;

  @ManyToOne(() => UserMaster, { nullable: true })
  @JoinColumn({ name: 'updatedBy' })
  updatedBy: UserMaster | null;
}

@Entity({ name: 'languageMaster' })
export class LanguageMaster extends Base {
  @Column({ type: 'varchar', length: 255, nullable: true, default: null })
  name: string | null;

  @Column({ type: 'tinyint', default: 1 })
  status: number;

  @ManyToOne(() => UserMaster, { nullable: true })
  @JoinColumn({ name: 'createdBy' })
  createdBy: UserMaster | null;

  @ManyToOne(() => UserMaster, { nullable: true })
  @JoinColumn({ name: 'updatedBy' })
  updatedBy: UserMaster | null;
}

@Entity({ name: 'studentMaster' })
export class Student extends Base {
  @Column({ type: 'varchar', length: 255 })
  name: string;

  @Column({ type: 'varchar', length: 255 })
  gender: string;

  @Column({ type: 'date', nullable: true, default: null })
  dob: Date | null;

  @Column({ type: 'varchar', length: 255, nullable: true, default: null })
  udiseCode: string | null;

  @Column({ type: 'varchar', length: 255, nullable: true, default: null })
  schoolName: string | null;

  @ManyToOne(() => GradeMaster, { nullable: true })
  @JoinColumn({ name: 'gradeId' })
  grade: GradeMaster | null;

  @ManyToOne(() => LanguageMaster, { nullable: true })
  @JoinColumn({ name: 'languageId' })
  language: LanguageMaster | null;

  @Column({ type: 'text', nullable: true, default: null })
  difficulties: string | null;

  @Column({ type: 'varchar', length: 255, nullable: true, default: null })
  familyType: string | null;

  @Column({ type: 'varchar', length: 255, nullable: true, default: null })
  siblings: string | null;

  @Column({ type: 'varchar', length: 255, nullable: true, default: null })
  fatherName: string | null;

  @Column({ type: 'int', nullable: true })
  fatherAge: number | null;

  @Column({ type: 'varchar', length: 255, nullable: true })
  fatherOccupation: string | null;

  @Column({ type: 'varchar', length: 255, nullable: true, default: null })
  fatherPhone: string | null;

  @Column({ type: 'varchar', length: 255, nullable: true, default: null })
  motherName: string | null;

  @Column({ type: 'int', nullable: true })
  motherAge: number | null;

  @Column({ type: 'varchar', length: 255, nullable: true })
  motherOccupation: string | null;

  @Column({ type: 'varchar', length: 255, nullable: true, default: null })
  motherPhone: string | null;

  @Column({ type: 'tinyint', default: 1 })
  status: number;

  @ManyToOne(() => UserMaster, { nullable: true })
  @JoinColumn({ name: 'createdBy' })
  createdBy: UserMaster | null;

  @ManyToOne(() => UserMaster, { nullable: true })
  @JoinColumn({ name: 'updatedBy' })
  updatedBy: UserMaster | null;
}

@Entity({ name: 'studentDocumentMapping' })
export class StudentDocumentMapping extends Base {
  @Column({ type: 'varchar', length: 255 })
  name: string;

  @ManyToOne(() => Student, { nullable: true })
  @JoinColumn({ name: 'studentId' })
  student: Student | null;

  @Column({ type: 'varchar', length: 255 })
  url: string;

  @Column({ type: 'tinyint', default: 1 })
  status: number;

  @ManyToOne(() => UserMaster, { nullable: true })
  @JoinColumn({ name: 'createdBy' })
  createdBy: UserMaster | null;

  @ManyToOne(() => UserMaster, { nullable: true })
  @JoinColumn({ name: 'updatedBy' })
  updatedBy: UserMaster | null;
}
