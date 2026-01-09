import { Matches } from 'class-validator';
import { CollegeEntity } from 'src/college/college.entity/college.entity';
import { Entity, Column, PrimaryGeneratedColumn, ManyToOne, CreateDateColumn } from 'typeorm';

@Entity('college_referral_entity')
export class CollegeReferralEntity {
  @PrimaryGeneratedColumn('uuid')
  collegereferencepersonid: number;

  @Column()
  collegereferencepersonname: string;

  @Column()
  collegereferencepersongender: string;

  @Column()
  collegereferencepersonemail: string;

  @Column({ type: "varchar", length: 10, unique: true, nullable: true })
  @Matches(/^\d{10}$/, { message: 'Mobile number must be exactly 10 digits' })
  collegereferencepersonmobileno: string;

  @Column()
  collegereferencepersonalternatemobileno: string;

  @Column()
  collegereferencepersoncollegename: string;

  @Column()
  collegereferencepersondepartmentname: string;

  @Column()
  collegereferencepersonotherinformation: string;

  @ManyToOne(() => CollegeEntity, (college) => college.collegeReferrals)
  college: CollegeEntity;

  @CreateDateColumn({ type: 'timestamp', nullable: true})
  createdAt: Date;
}
