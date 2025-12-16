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
