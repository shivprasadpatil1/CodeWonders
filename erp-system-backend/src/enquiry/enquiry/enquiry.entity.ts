import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, OneToMany, JoinColumn, OneToOne } from 'typeorm';
// import { Intern } from './intren.entity';
import { IsEmail, IsOptional, IsString, Length, Matches } from 'class-validator';
import { Intern } from '../internsdetails/intern.entity';
import { Familys } from '../family/family.entity';


@Entity()
export class EnquiryEntity {
  @PrimaryGeneratedColumn('uuid')
   id:number;

  @Column({ type: 'varchar',nullable:true })
  firstname: string;

  @Column({ type: 'varchar' ,nullable:true})
  middlename: string;

  @Column({ type: 'varchar',nullable:true })
  lastname: string;

  @Column({ type: 'varchar',unique: true ,nullable:true})
  email: string;

  @Column({ type: 'varchar' ,nullable:true})
  gender: string;

  @Column('date',{nullable:true})
  dob: string;

  @Column({ type: 'varchar',nullable:true })
  address: string;

  @Column({ type: 'varchar' ,nullable:true})
  countryname: string;

  @Column({ type: 'varchar' ,nullable:true})
  statename: string;

  @Column({ type: 'varchar' ,nullable:true})
  districtname: string;

  @Column({ type: 'varchar' ,nullable:true})
  talukaname: string;

  @Column({ type: 'varchar' ,nullable:true})
  villagecityname: string;

  @Column({ type: 'varchar', nullable: true })
  pincode: string;
  
  @Column({ type: 'varchar', nullable: true })
  mobileno: string;

  @Column({ type: 'varchar', nullable: true })
  alternatemobileno: string;

  @Column({ type: 'varchar' ,nullable:true})
  qualification: string;

  @Column({ type: 'varchar' ,nullable:true})
  collegecoursename: string;

  @Column({ type: 'varchar' ,nullable:true})
  grade: string;

  @Column('date', {nullable:true})
  enddate: string;

  @Column({ type: 'varchar' ,nullable:true})
  collegecity: string;

  @Column({ type: 'varchar' ,nullable:true})
  collegename: string;

 @Column('simple-array', { nullable: true })
 trainingcategories: string[];

 @Column('simple-json', { nullable: true })
 categoriesratings: Record<string, number>;

  @Column({ type: 'varchar' ,nullable:true})
  trainingbatch: string;

  @Column('simple-array',{nullable:true})
  trainingreference: string[];

  @OneToMany(() => Intern, (intern) => intern.enquiry)
  interns: Intern[];
  
  @OneToMany(() => Familys, (family) => family.enquiry)
  familyDetails: Familys[];
  


}

