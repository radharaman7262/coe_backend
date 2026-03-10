import { Entity, Column, ManyToOne, JoinColumn } from 'typeorm';
import { Base } from 'src/modules/base';
import { UserTypeMaster } from 'src/modules/user-type/entities/user-type.entity';
import { UserMaster } from 'src/modules/users/entities/user.entity';

@Entity({ name: 'rolemaster' })
export class RoleMaster extends Base {
  @Column({ type: 'varchar' })
  name: string;

  @ManyToOne(() => UserTypeMaster)
  @JoinColumn({ name: 'userTypeId' })
  userType: UserTypeMaster;

  @Column({ type: 'tinyint', default: 1 })
  status: number;

  @ManyToOne(() => UserMaster)
  @JoinColumn({ name: 'createdBy' })
  createdBy: UserMaster;

  @ManyToOne(() => UserMaster)
  @JoinColumn({ name: 'updatedBy' })
  updatedBy: UserMaster;
}

@Entity({ name: 'specializationMaster' })
export class SpecializationMaster extends Base {
  @Column({ type: 'varchar', length: 255, nullable: true, default: null })
  name: string | null;

  @ManyToOne(() => RoleMaster, { nullable: true })
  @JoinColumn({ name: 'roleId' })
  role: RoleMaster | null;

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
