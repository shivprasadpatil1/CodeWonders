import { Body, Controller, Post } from '@nestjs/common';
import { AdminService } from './admin.service';

@Controller('admin')
export class AdminController {
    constructor(private readonly adminService: AdminService){}

    @Post('login')
    async login(@Body('username') username: string, @Body('password') password: string) {
        return this.adminService.login(username, password)
    }
}
