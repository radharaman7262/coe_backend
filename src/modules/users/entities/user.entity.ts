import { Base } from 'src/modules/base';
import { CenterMaster } from 'src/modules/center/entities/center.entity';
import {
  RoleMaster,
  SpecializationMaster,
} from 'src/modules/roles/entities/role.entity';
import { EducatorMaster } from 'src/modules/special-educator/entities/educator.entity';
import { LanguageMaster } from 'src/modules/students/entities/student.entity';
import { UserTypeMaster } from 'src/modules/user-type/entities/user-type.entity';
import {
  Entity,
  Column,
  ManyToOne,
  JoinColumn,
  OneToMany,
  OneToOne,
} from 'typeorm';

@Entity({ name: 'usermaster' })
export class UserMaster extends Base {
  @ManyToOne(() => RoleMaster, { nullable: true })
  @JoinColumn({ name: 'roleId' })
  role: RoleMaster | null;

  @ManyToOne(() => UserTypeMaster, { nullable: true })
  @JoinColumn({ name: 'userTypeId' })
  userType: UserTypeMaster | null;

  @Column({ type: 'varchar', length: 255, nullable: true })
  firstName: string | null;

  @Column({ type: 'varchar', length: 255, nullable: true })
  lastName: string | null;

  @Column({ type: 'varchar', length: 255, nullable: true })
  email: string | null;

  @Column({ type: 'varchar', length: 255, nullable: true })
  phone: string | null;

  @Column({ type: 'varchar', length: 255, nullable: true })
  password: string | null;

  @Column({ type: 'tinyint', default: 0 })
  isEmailSent: number;

  /**
   * 0 -> inactive
   * 1 -> active
   * 2 -> deleted
   * 3 -> first time
   */
  @Column({ type: 'tinyint', default: 1 })
  status: number;

  @Column({ type: 'text', nullable: true })
  token: string | null;

  @ManyToOne(() => UserMaster, { nullable: true })
  @JoinColumn({ name: 'createdBy' })
  createdBy: UserMaster | null;

  @ManyToOne(() => UserMaster, { nullable: true })
  @JoinColumn({ name: 'updatedBy' })
  updatedBy: UserMaster | null;

  @ManyToOne(() => CenterMaster, { nullable: true })
  @JoinColumn({ name: 'centerId' })
  centerId: CenterMaster | null;

  @OneToMany(() => UserSpecializationMapping, (usm) => usm.user)
  userSpecializations: UserSpecializationMapping[];

  @Column({ type: 'tinyint', default: 0 })
  isAdmin: number;

  @OneToOne(() => EducatorMaster, (ed) => ed.user)
  EducatorMaster: EducatorMaster;
}

@Entity({ name: 'userlanguagemapping' })
export class UserLanguageMapping extends Base {
  @ManyToOne(() => LanguageMaster, { nullable: true })
  @JoinColumn({ name: 'languageId' })
  language: LanguageMaster | null;

  @ManyToOne(() => UserMaster, { nullable: true })
  @JoinColumn({ name: 'userId' })
  user: UserMaster | null;

  @ManyToOne(() => UserMaster, { nullable: true })
  @JoinColumn({ name: 'createdBy' })
  createdBy: UserMaster | null;

  @ManyToOne(() => UserMaster, { nullable: true })
  @JoinColumn({ name: 'updatedBy' })
  updatedBy: UserMaster | null;
}

@Entity({ name: 'userspecializationmapping' })
export class UserSpecializationMapping extends Base {
  @ManyToOne(() => SpecializationMaster, { nullable: true })
  @JoinColumn({ name: 'specializationId' })
  specialization: SpecializationMaster | null;

  @ManyToOne(() => UserMaster, { nullable: true })
  @JoinColumn({ name: 'userId' })
  user: UserMaster | null;

  @ManyToOne(() => UserMaster, { nullable: true })
  @JoinColumn({ name: 'createdBy' })
  createdBy: UserMaster | null;

  @ManyToOne(() => UserMaster, { nullable: true })
  @JoinColumn({ name: 'updatedBy' })
  updatedBy: UserMaster | null;
}
