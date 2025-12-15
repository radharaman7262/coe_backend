import { Base } from 'src/modules/base';
import { UserTypeMaster } from 'src/modules/user-type/entities/user-type.entity';
import { CommunicationName, CommunicationType } from 'src/utils/enums';
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
  CreateDateColumn,
  UpdateDateColumn,
  Index,
} from 'typeorm';

@Entity('communicationtemplatemaster')
export class CommunicationTemplateMaster extends Base {
  @Column({ type: 'int', default: 0, nullable: true })
  @Index()
  userTypeId: number;

  @Column({
    type: 'enum',
    enum: CommunicationType,
    default: CommunicationType.OTHER,
    nullable: true,
  })
  communicationType: CommunicationType;

  @Column({ type: 'text', nullable: true })
  templateText: string;

  @Column({ type: 'tinyint', width: 3, default: 1, nullable: true })
  status: number;

  @Column({
    type: 'enum',
    enum: CommunicationName,
    default: CommunicationName.SIGN_UP,
    nullable: true,
  })
  communicationName: CommunicationName;

  // Relations (Optional, for eager/lazy loading)

  @ManyToOne(() => UserTypeMaster, { nullable: true })
  @JoinColumn({ name: 'userTypeId' })
  userType: UserTypeMaster;

  @Column({ type: 'varchar', nullable: true })
  subjectName: string;

  @Column({ type: 'int', default: null, nullable: true })
  cronDay: number;
}
