import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { MenuService } from './menu.service';
import { MenuController } from './menu.controller';
import { MenuEntity } from './menu.entity/menu.entity';
import { SubmenuEntity } from './submenu.entity/submenu.entity';

@Module({
  imports: [TypeOrmModule.forFeature([MenuEntity, SubmenuEntity])],
  providers: [MenuService],
  controllers: [MenuController]
})
export class MenuModule {}
