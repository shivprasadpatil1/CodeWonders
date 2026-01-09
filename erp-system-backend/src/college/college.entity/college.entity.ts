import { Matches } from 'class-validator';
import {
  Column,
  CreateDateColumn,
  Entity,
  OneToMany,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { CollegepersonEntity } from '../collegeperson.entity/collegeperson.entity';
import { CollegecourseEntity } from '../collegecourse.entity/collegecourse.entity';
import { CollegeReferralEntity } from 'src/college-referral/college-referral.entity/college-referral.entity';

@Entity()
export class CollegeEntity {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'varchar' })
  collegename: string;

  @Column({ type: 'varchar' })
  university: string;

  @Column({ type: 'varchar' })
  collegecampus: string;

  @Column({ type: 'varchar' })
  collegeaddress: string;

  @Column({ type: 'varchar' })
  collegecountry: string;

  @Column({ type: 'varchar' })
  collegestate: string;

  @Column({ type: 'varchar' })
  collegedistrict: string;

  @Column({ type: 'varchar' })
  collegetaluka: string;

  @Column({ type: 'varchar' })
  collegecity: string;

  @Column({ type: 'integer' })
  collegepincode: number;

  @Column({ type: 'varchar', length: 13, unique: true, nullable: true })
  @Matches(/^\d{13}$/, { message: 'Mobile number must be exactly 13 digits' })
  collegephoneno: string;

  @Column({ type: 'varchar', unique: true })
  collegeemail: string;

  @Column({ type: 'varchar' })
  collegestatus: string;

  // One-to-Many relationship with voteruser
  @OneToMany(
    () => CollegepersonEntity,
    (collegeperson) => collegeperson.college,
    { cascade: true, eager: true },
  )
  collegePersons: CollegepersonEntity[];

  // One-to-Many relationship with voteruser
  @OneToMany(
    () => CollegecourseEntity,
    (collegecourse) => collegecourse.college,
    { cascade: true, eager: true },
  )
  collegeCourses: CollegecourseEntity[];

  // One-to-Many relationship with voteruser
  @OneToMany(
    () => CollegeReferralEntity,
    (collegeReferral) => collegeReferral.college,
    { cascade: true, eager: true },
  )
  collegeReferrals: CollegeReferralEntity[];

  @CreateDateColumn({ type: 'timestamp', nullable: true })
  createdAt: Date;
}
