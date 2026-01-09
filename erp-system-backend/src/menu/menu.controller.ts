import { Controller, Post, Body, Get, HttpException, HttpStatus } from '@nestjs/common';
import { MenuService } from './menu.service';

@Controller('menu')
export class MenuController {
  constructor(private readonly menuService: MenuService) { }

  @Post('create-menu')
  async createMenu(
    @Body('name') name: string,
    @Body('urlmenu') urlmenu: string) {
    try {
      return this.menuService.createMenu(name, urlmenu);
    } catch (error) {
      throw error;
    }

  }

  @Get('get-menus')
  async getMenus() {
    return this.menuService.getAllMenus();
  }

  @Post('create-submenu')
  async createSubMenu(
    @Body('menuId') menuId: number,
    @Body('name') name: string,
    @Body('url') url: string,
  ) {
    try {
      return this.menuService.createSubMenu(menuId, name, url);
    } catch (error) {
      throw error;
    }
    
  }
}
