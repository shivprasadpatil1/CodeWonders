import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from 'typeorm';
import { Matches } from 'class-validator';
import { EnquiryEntity } from 'src/enquiry/enquiry/enquiry.entity';

@Entity()
export class Familys {
  @PrimaryGeneratedColumn('uuid')
  id: number;

  @Column({ type: 'varchar', nullable: true })
  familyfirstname: string;

  @Column({ type: 'varchar', nullable: true })
  familymiddlename: string;

  @Column({ type: 'varchar', nullable: true })
  familylastname: string;

  @Column({ type: 'varchar', nullable: true })
  relation: string;

  @Column({ type: 'varchar', nullable: true })
  occupation: string;

  @Column({ type: 'varchar', length: 10, unique: true, nullable: true })
  @Matches(/^\d{10}$/, { message: 'Mobile number must be exactly 10 digits' })
  familymobileno: string;

  @Column({ type: 'varchar', length: 10, unique: true, nullable: true })
  @Matches(/^\d{10}$/, { message: 'Mobile number must be exactly 10 digits' })
  familyalternatemobileno: string;


  @ManyToOne(() => EnquiryEntity, (enquiry) => enquiry.familyDetails)
  enquiry: EnquiryEntity;
  

  
}
