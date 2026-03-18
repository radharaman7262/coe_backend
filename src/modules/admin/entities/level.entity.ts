import { Entity, Column } from 'typeorm';

@Entity({ name: 'levelmaster' })
export class LevelMaster {
  @Column({ primary: true, type: 'int', generated: 'increment' })
  id: number;

  @Column({ type: 'text', nullable: true })
  level: string;

  @Column({ type: 'text', nullable: true })
  achieved: string;

  @Column({ type: 'text', nullable: true })
  purpose: string;

  @Column({ type: 'tinyint', nullable: true })
  status: number;
}
