import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
} from 'typeorm';

@Entity()
export class UniversityEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  universityname: string;

  @Column()
  address: string;

  @CreateDateColumn({ type: 'timestamp', nullable: true })
  createdAt: Date;
}
