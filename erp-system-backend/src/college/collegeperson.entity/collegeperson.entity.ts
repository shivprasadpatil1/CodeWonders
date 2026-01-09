import {
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { CollegeEntity } from '../college.entity/college.entity';
import { Matches } from 'class-validator';

@Entity()
export class CollegepersonEntity {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'varchar' })
  collegepersonname: string;

  @Column({ type: 'varchar' })
  collegepersondesignation: string;

  @Column({ type: 'varchar', length: 10, unique: true })
  @Matches(/^\d{10}$/, { message: 'Mobile number must be exactly 10 digits' })
  collegepersonmobileno: string;

  @Column({ type: 'varchar' })
  collegepersonemail: string;

  @ManyToOne(() => CollegeEntity, (college) => college.collegePersons, {
    nullable: true,
  })
  @JoinColumn({ name: 'collegeid' }) // Explicit foreign key column name
  college: CollegeEntity;

  @CreateDateColumn({ type: 'timestamp', nullable: true })
  createdAt: Date;
}
