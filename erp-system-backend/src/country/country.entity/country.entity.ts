import { StateEntity } from 'src/state/state.entity/state.entity';
import { Entity, PrimaryGeneratedColumn, Column, OneToMany, CreateDateColumn } from 'typeorm';

@Entity()
export class CountryEntity {
  @PrimaryGeneratedColumn('uuid')
  id: number;

  @Column({ unique: true })
  countryname: string;

  @Column({ type: 'varchar', nullable: true })
  countryisocode: string;

  @Column({ type: 'integer', nullable: true })
  countrycode: string;

  // This will automatically query the 'State' table using the foreign key 'countryId' in 'State' table

  @OneToMany(() => StateEntity, (state) => state.country)
  states: StateEntity[];

  @CreateDateColumn({ type: 'timestamp', nullable:true})
  createdAt: Date;
}
