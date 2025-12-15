import { Base } from 'src/modules/base';
import { UserMaster } from 'src/modules/users/entities/user.entity';
import { Entity, Column, ManyToOne, JoinColumn } from 'typeorm';

@Entity({ name: 'userTypeMaster' })
export class UserTypeMaster extends Base {
  @Column({ type: 'varchar' })
  name: string;

  @Column({ type: 'tinyint', default: 1 })
  status: number;
}
