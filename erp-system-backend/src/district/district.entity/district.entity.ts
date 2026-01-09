import { StateEntity } from 'src/state/state.entity/state.entity';
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
  CreateDateColumn,
} from 'typeorm';

@Entity()
export class DistrictEntity {
  @PrimaryGeneratedColumn('uuid')
  id: number;
  // Manually define the stateid column
  @Column({ type: 'uuid', name: 'stateid' })
  stateid: string; // Ensure that the type is correct (uuid)

  @ManyToOne(() => StateEntity, (state) => state.id, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'stateid' }) // Join on the manually defined stateid column
  state: StateEntity;

  @Column()
  districtname: string;

  @CreateDateColumn({ type: 'timestamp', nullable: true })
  createdAt: Date;
}
