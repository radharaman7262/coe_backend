export class Center {}
import { Base } from 'src/modules/base';
import { UserMaster } from 'src/modules/users/entities/user.entity';
import { Entity, Column, ManyToOne, JoinColumn } from 'typeorm';

@Entity({ name: 'centermaster' })
export class CenterMaster extends Base {
  @Column({ type: 'varchar', length: 255 })
  name: string;

  @Column({ type: 'varchar', length: 255 })
  address: string;

  @Column({ type: 'varchar', length: 255 })
  phone: string;

  @ManyToOne(() => UserMaster, { nullable: true })
  @JoinColumn({ name: 'userId' })
  user: UserMaster | null;

  @Column({ type: 'tinyint', default: 1 })
  status: number;

  @ManyToOne(() => UserMaster, { nullable: true })
  @JoinColumn({ name: 'createdBy' })
  createdBy: UserMaster | null;

  @ManyToOne(() => UserMaster, { nullable: true })
  @JoinColumn({ name: 'updatedBy' })
  updatedBy: UserMaster | null;
}
