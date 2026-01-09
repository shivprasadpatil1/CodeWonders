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
export class CollegecourseEntity {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'varchar' })
  collegecoursename: string;

  @Column({ type: 'varchar', nullable: true })
  collegecourseduration: string;

  @Column({ type: 'boolean', default: false })
  internshipapplicability: boolean;

  @Column({ type: 'varchar' })
  internshipduration: string;

  @Column({ type: 'varchar' })
  studentintake: string;

  @Column({ type: 'varchar' })
  collegecoursehodname: string;

  @Column({ type: 'varchar', length: 10, unique: true, nullable: true })
  @Matches(/^\d{10}$/, { message: 'Mobile number must be exactly 10 digits' })
  collegecoursehodno: string;

  @Column({ type: 'varchar' })
  collegecoursehodemail: string;

  @ManyToOne(() => CollegeEntity, (college) => college.collegeCourses, {
    nullable: true,
  })
  @JoinColumn({ name: 'collegeid' }) // Explicit foreign key column name
  college: CollegeEntity;
  @CreateDateColumn({ type: 'timestamp', nullable: true })
  createdAt: Date;
}
