import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  OneToMany,
  CreateDateColumn,
} from 'typeorm';
import { SubmenuEntity } from '../submenu.entity/submenu.entity';

@Entity()
export class MenuEntity {
  @PrimaryGeneratedColumn('uuid')
  id: number;

  @Column({ unique: true })
  name: string;

  @Column()
  urlmenu: string;

  @Column({ default: 0 })
  order: number;

  @OneToMany(() => SubmenuEntity, (submenu) => submenu.menu, { cascade: true })
  submenus: SubmenuEntity[];

  @CreateDateColumn({ type: 'timestamp', nullable: true })
  createdAt: Date;
}
