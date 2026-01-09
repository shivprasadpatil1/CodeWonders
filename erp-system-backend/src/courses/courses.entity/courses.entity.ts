import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn } from 'typeorm';

@Entity()
export class CoursesEntity {
  @PrimaryGeneratedColumn('uuid')
  id: number;

  @Column({ unique: true })
  collegecoursename: string;

  @CreateDateColumn({type: 'timestamp', nullable: true})
  createdAt: Date;
}
