import { Column, CreateDateColumn, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity()
export class DesignationEntity {

    @PrimaryGeneratedColumn('uuid')
    id: number;

    @Column({ unique: true})
    designationname: string;

    @CreateDateColumn({type : 'timestamp', nullable: true})
    createdAt: Date;
}
