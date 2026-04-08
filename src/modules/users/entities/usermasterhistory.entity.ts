import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  ManyToOne,
  JoinColumn,
  Index,
} from 'typeorm';
import { UserMaster } from './user.entity';

@Entity('usermasterhistory')
export class UserMasterHistory {
  @PrimaryGeneratedColumn({ type: 'bigint' })
  id: number;

  @Index()
  @Column({ type: 'bigint', nullable: true })
  roleId: number;

  @Column({ type: 'bigint', nullable: true })
  userTypeId: number;

  @Column({ type: 'varchar', length: 255, nullable: true })
  firstName: string;

  @Column({ type: 'varchar', length: 255, nullable: true })
  lastName: string;

  @Column({ type: 'varchar', length: 255, nullable: true })
  email: string;

  @Column({ type: 'varchar', length: 255, nullable: true })
  phone: string;

  @Column({ type: 'varchar', length: 255, nullable: true })
  password: string;

  @Column({ type: 'tinyint', default: 0, nullable: true })
  isEmailSent: number;

  @Column({
    type: 'tinyint',
    default: 1,
    nullable: true,
    comment: '0->inactive, 1->active, 2->delete, 3->firsttime',
  })
  status: number;

  @Index()
  @Column({ type: 'bigint', nullable: true })
  createdBy: number;

  @Index()
  @Column({ type: 'bigint', nullable: true })
  updatedBy: number;

  @CreateDateColumn({
    type: 'timestamp',
    default: () => 'CURRENT_TIMESTAMP',
  })
  createdAt: Date;

  @UpdateDateColumn({
    type: 'timestamp',
    default: () => 'CURRENT_TIMESTAMP',
    onUpdate: 'CURRENT_TIMESTAMP',
  })
  updatedAt: Date;

  @Column({ type: 'text', nullable: true })
  token: string;

  @Column({ type: 'bigint', nullable: true })
  centerId: number;

  @Column({ type: 'int', default: 0, nullable: true })
  isAdmin: number;

  @Index()
  @Column({ type: 'bigint', nullable: true })
  userId: number;

  @ManyToOne(() => UserMaster, {
    nullable: true,
    onDelete: 'NO ACTION',
    onUpdate: 'NO ACTION',
  })
  @JoinColumn({ name: 'userId' })
  userMaster: UserMaster;
}
