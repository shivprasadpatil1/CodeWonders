import { DistrictEntity } from 'src/district/district.entity/district.entity';
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
  CreateDateColumn,
} from 'typeorm';

@Entity()
export class TalukaEntity {
  @PrimaryGeneratedColumn('uuid')
  id: number;

  // Manually define the stateid column
  @Column({ type: 'uuid', name: 'districtid' })
  districtid: string; // Ensure that the type is correct (uuid)

  @ManyToOne(() => DistrictEntity, (district) => district.id, {
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'districtid' }) // Custom foreign key column name
  district: DistrictEntity;

  @Column()
  talukaname: string;

  @CreateDateColumn({ type: 'timestamp', nullable: true })
  createdAt: Date;
}
