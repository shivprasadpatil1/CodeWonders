import { TrainingPath } from 'src/trainingpath/trainingpath/trainingPath.entity';
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  ManyToMany,
} from 'typeorm';

@Entity()
export class Category {
  @PrimaryGeneratedColumn('uuid')
  id: number;

  @Column({ type: 'varchar', unique: true, nullable: true })
  categoryname: string;

  @CreateDateColumn({ type: 'timestamp', nullable: true })
  createdAt: Date;

  @ManyToMany(() => TrainingPath, (trainingpath) => trainingpath.categoryname)
  trainingpaths: TrainingPath[];

}
