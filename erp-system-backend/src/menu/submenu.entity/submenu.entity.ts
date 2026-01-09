import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  ManyToOne,
  CreateDateColumn,
} from 'typeorm';
import { MenuEntity } from '../menu.entity/menu.entity';

@Entity()
export class SubmenuEntity {
  @PrimaryGeneratedColumn('uuid')
  id: number;

  @Column({ unique: true })
  name: string;

  @Column()
  url: string;

  @ManyToOne(() => MenuEntity, (menu) => menu.submenus)
  menu: MenuEntity;

  @CreateDateColumn({ type: 'timestamp', nullable: true })
  createdAt: Date;
}
