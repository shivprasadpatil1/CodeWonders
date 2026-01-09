import { CountryEntity } from 'src/country/country.entity/country.entity';
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
  CreateDateColumn,
} from 'typeorm';

@Entity()
export class StateEntity {
  @PrimaryGeneratedColumn('uuid')
  id: number;

  // Manually define the countryid column
  @Column({ type: 'uuid', name: 'countryid' })
  countryid: string; // Ensure that the type is correct (uuid)

  @ManyToOne(() => CountryEntity, (country) => country.id, {
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'countryid' }) // Custom foreign key column name
  country: CountryEntity;

  @Column()
  statename: string;

  @CreateDateColumn({ type: 'timestamp', nullable: true })
  createdAt: Date;
}
