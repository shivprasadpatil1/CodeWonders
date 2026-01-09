
import { Category } from "src/trainingcategory/category.entity/category.entity";
import { Column, CreateDateColumn, Entity, JoinTable, ManyToMany, OneToMany, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";

@Entity()
export class TrainingPath {
  @PrimaryGeneratedColumn('uuid')
  id: number;

  @Column({ type: 'varchar', nullable:true }) // Make this non-nullable
  trainingpathtitle: string;

  @Column({ type: 'varchar', nullable:true }) // Make this non-nullable
  trainingpathid: number;

 
  @Column({ nullable: true }) // Store file paths as an array of strings
  trainingpathsyllabus: string;

  @Column({ type: 'varchar', nullable:true }) // Make this non-nullable
  trainingpathduration: string;

  @Column({ type: 'varchar', nullable:true }) // Make this non-nullable
  trainingpathschedule: string;

  @Column('simple-array', { nullable: true })
  trainingpathcategories: string[];

  @Column({ type: 'float', nullable:true, default: 0 }) // Changed to 'float' for numeric data
  trainingpathfees: number = 0;

  @Column({ type: 'varchar', nullable:true }) // Make this non-nullable
  trainingpathrevisionid: number;

  @Column({ type: 'date', nullable:true }) // Make this non-nullable
  trainingpathrevisiondate: string;

  @ManyToMany(() => Category, (category) => category.trainingpaths) // Many-to-many relation
  @JoinTable() // Creates a join table between TrainingPath and Category
  categoryname: Category[];
  
  @CreateDateColumn({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
  createdAt: Date;

  @UpdateDateColumn({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP', onUpdate: 'CURRENT_TIMESTAMP' })
  updatedAt: Date;
}
