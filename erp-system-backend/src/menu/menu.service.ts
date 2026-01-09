//menu.service.ts
import { Injectable, HttpException, HttpStatus } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { MenuEntity } from './menu.entity/menu.entity';
import { SubmenuEntity } from './submenu.entity/submenu.entity';

@Injectable()
export class MenuService {
  constructor(
    @InjectRepository(MenuEntity)
    private menuRepository: Repository<MenuEntity>,
    @InjectRepository(SubmenuEntity)
    private submenuRepository: Repository<SubmenuEntity>,
  ) {}
  async createMenu(name: string, urlmenu: string): Promise<MenuEntity> {
    const existingMenu = await this.menuRepository.findOneBy({ name });
    if (existingMenu) {
      throw new HttpException(
        `Duplicate Menu Name can't be created, change the name`,
        HttpStatus.BAD_REQUEST,
      );
    }
    // Get the current max order
    const maxOrderMenu = await this.menuRepository
      .createQueryBuilder('menu')
      .select('MAX(menu.order)', 'max')
      .getRawOne();
    const nextOrder = (maxOrderMenu.max || 0) + 1; // Determine the next order value
    const menu = this.menuRepository.create({ name, urlmenu, order: nextOrder });
    return this.menuRepository.save(menu);
  }
  async createSubMenu(menuId: number, name: string, url: string): Promise<SubmenuEntity> {
    const menu = await this.menuRepository.findOneBy({ id: menuId });
    if (!menu) {
      throw new HttpException('Menu not found', HttpStatus.NOT_FOUND);
    }
    const existingSubMenu = await this.submenuRepository.findOneBy({ name });
    if (existingSubMenu) {
      throw new HttpException(
        `Duplicate Submenu Name can't be created, change the name`,
        HttpStatus.BAD_REQUEST,
      );
    }
    const submenu = this.submenuRepository.create({ name, url, menu });
    return this.submenuRepository.save(submenu);
  }
  async getAllMenus(): Promise<MenuEntity[]> {
    return this.menuRepository.find({ relations: ['submenus'], order: { order: 'ASC' } });
  }
}