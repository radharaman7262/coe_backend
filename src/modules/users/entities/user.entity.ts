import { Base } from 'src/modules/base';
import { RoleMaster } from 'src/modules/roles/entities/role.entity';
import { UserTypeMaster } from 'src/modules/user-type/entities/user-type.entity';
import { Entity, Column, ManyToOne, JoinColumn } from 'typeorm';

@Entity({ name: 'userMaster' })
export class UserMaster extends Base {
  /* -------------------- Relations -------------------- */

  @ManyToOne(() => RoleMaster, { nullable: true })
  @JoinColumn({ name: 'roleId' })
  role: RoleMaster | null;

  @ManyToOne(() => UserTypeMaster, { nullable: true })
  @JoinColumn({ name: 'userTypeId' })
  userType: UserTypeMaster | null;

  /* -------------------- Basic Info -------------------- */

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

  /* -------------------- Status -------------------- */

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

  /* -------------------- Token -------------------- */

  @Column({ type: 'text', nullable: true })
  token: string | null;

  /* -------------------- Audit Fields -------------------- */

  @ManyToOne(() => UserMaster, { nullable: true })
  @JoinColumn({ name: 'createdBy' })
  createdBy: UserMaster | null;

  @ManyToOne(() => UserMaster, { nullable: true })
  @JoinColumn({ name: 'updatedBy' })
  updatedBy: UserMaster | null;
}
