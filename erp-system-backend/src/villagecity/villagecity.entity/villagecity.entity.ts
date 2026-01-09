import { TalukaEntity } from 'src/taluka/taluka.entity/taluka.entity';
import {
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';

@Entity()
export class VillagecityEntity {
  @PrimaryGeneratedColumn('uuid')
  id: number;

  @Column({ type: 'uuid', name: 'talukaid' })
  talukaid: string; // Ensure that the type is correct (uuid)

  @ManyToOne(() => TalukaEntity, (taluka) => taluka.id, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'talukaid' }) // Custom foreign key column name
  taluka: TalukaEntity;

  @Column()
  villagecityname: string;

  @CreateDateColumn({ type: 'timestamp', nullable: true })
  createdAt: Date;
}
