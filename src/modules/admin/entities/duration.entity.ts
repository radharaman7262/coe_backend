import { Entity, Column } from 'typeorm';

@Entity({ name: 'durationmaster' })
export class DurationMaster {
  @Column({ primary: true, type: 'int', generated: 'increment' })
  id: number;

  @Column({ type: 'text', nullable: true })
  name: string;

  @Column({ type: 'tinyint', nullable: true })
  status: number;
}
