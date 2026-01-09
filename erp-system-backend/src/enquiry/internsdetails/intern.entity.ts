import { Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from "typeorm";
import { EnquiryEntity } from "../enquiry/enquiry.entity";


@Entity()
export class Intern {

  @PrimaryGeneratedColumn('uuid')
  id: number;
    
  @Column({type:'varchar', nullable:true})
  companyname: string;

  @Column({type:'varchar', nullable:true})
  internshipduration: string;

  @Column({type:'varchar', nullable:true})
  technology: string;

  @Column({type:'varchar', nullable:true})
  otherdetails: string;


  @ManyToOne(() => EnquiryEntity, (enquiry) => enquiry.interns)
  enquiry: EnquiryEntity;

  
}