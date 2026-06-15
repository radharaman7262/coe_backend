import { Base } from 'src/modules/base';
import { CenterMaster } from 'src/modules/center/entities/center.entity';
import { CpChildInformation } from 'src/modules/clinical-psychologist/entities/cpChildInformation.entity';
import { UserMaster } from 'src/modules/users/entities/user.entity';
import { Entity, Column, ManyToOne, JoinColumn, OneToOne } from 'typeorm';

@Entity({ name: 'grademaster' })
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

@Entity({ name: 'languagemaster' })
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

@Entity({ name: 'studentmaster' })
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

  @Column({
    type: 'enum',
    enum: ['1', '2', '3', '4', '5'],
    nullable: true,
    default: null,
    comment:
      '1=>Noschool,2=>HomeScool,3=>PlaySchool,4=>GovtSchool,5=>PVTSchool',
  })
  schoolType: number | null;

  @OneToOne(() => CpChildInformation, (cp) => cp.student)
  cpChildInformation: CpChildInformation;

  @Column({ type: 'int', nullable: true })
  stateId: number;

  @Column({ type: 'varchar', length: 50, nullable: true })
  stateName: string;

  @Column({ type: 'int', nullable: true })
  districtId: number;

  @Column({ type: 'varchar', length: 50, nullable: true })
  districtName: string;

  @Column({ type: 'int', nullable: true })
  blockId: number;

  @Column({ type: 'varchar', length: 50, nullable: true })
  blockName: string;

  @Column({ type: 'varchar', length: 100, nullable: true })
  address: string;

  @Column({ type: 'varchar', length: 10, nullable: true })
  pincode: string;

  @ManyToOne(() => CenterMaster, { nullable: true })
  @JoinColumn({ name: 'centerId' })
  center: CenterMaster | null;

  @ManyToOne(() => UserMaster, { nullable: true })
  @JoinColumn({ name: 'caseManagerId' })
  caseManager: UserMaster | null;
}

@Entity({ name: 'studentdocumentmapping' })
export class StudentDocumentMapping extends Base {
  @Column({ type: 'varchar', length: 255 })
  name: string;

  @ManyToOne(() => Student, { nullable: false })
  @JoinColumn({ name: 'studentId' })
  student: Student;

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
