import { Base } from 'src/modules/base';
import { RoleMaster } from 'src/modules/roles/entities/role.entity';
import { UserTypeMaster } from 'src/modules/user-type/entities/user-type.entity';
import { Entity, Column, ManyToOne, JoinColumn } from 'typeorm';

@Entity({ name: 'userMaster' })
export class UserMaster extends Base {
  @ManyToOne(() => RoleMaster)
  @JoinColumn({ name: 'roleId' })
  role: RoleMaster;

  @ManyToOne(() => UserTypeMaster)
  @JoinColumn({ name: 'userTypeId' })
  userType: UserTypeMaster;

  @Column({ type: 'varchar', nullable: true, default: null })
  fullName: string | null;

  @Column({ type: 'varchar', unique: true })
  email: string;

  @Column({ type: 'varchar', nullable: true, default: null })
  phone: string | null;

  @Column({ type: 'varchar', default: null })
  password: string;

  @Column({ type: 'tinyint', default: 0 })
  isEmailSent: number;

  @Column({ type: 'tinyint', default: 1 })
  status: number;

  @Column({ type: 'text', nullable: true, default: null })
  token: string | null;
  
    @ManyToOne(() => UserMaster)
    @JoinColumn({ name: 'createdBy' })
    createdBy: UserMaster;
  
    @ManyToOne(() => UserMaster)
    @JoinColumn({ name: 'updatedBy' })
    updatedBy: UserMaster;
  
}
