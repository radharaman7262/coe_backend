import { Base } from 'src/modules/base';
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
  Index,
  CreateDateColumn,
  UpdateDateColumn,
} from 'typeorm';
import { UserMaster } from './user.entity';
import { RegionMaster } from 'src/modules/teacher/entities/regionmaster.entity';
import { StateMaster } from 'src/modules/teacher/entities/statemaster.entity';
import { DistrictMaster } from 'src/modules/teacher/entities/districtmaster.entity';

@Entity('userregionschoolmapping')
export class UserRegionSchoolMapping extends Base {
  @Column({ type: 'bigint', nullable: true })
  @Index()
  userId: number;

  @Column({ type: 'int', nullable: true })
  @Index()
  regionId: number;

  @ManyToOne(() => StateMaster, { nullable: true })
  @JoinColumn({ name: 'stateId' })
  stateId: StateMaster;

  @ManyToOne(() => DistrictMaster, { nullable: true })
  @JoinColumn({ name: 'districtId' })
  districtId: DistrictMaster;

  @Column({ type: 'varchar', nullable: true })
  udiseCode: string;

  @Column({ type: 'varchar', length: 255, nullable: true })
  school: string;

  @Column({ type: 'bigint', nullable: true })
  schoolId: number;

  @Column({ type: 'tinyint', width: 3, default: 1, nullable: true })
  status: number;

  // Relations (Optional)
  @ManyToOne(() => UserMaster, { nullable: true })
  @JoinColumn({ name: 'userId' })
  user: UserMaster;

  @ManyToOne(() => RegionMaster, { nullable: true })
  @JoinColumn({ name: 'regionId' })
  region: RegionMaster;
}
