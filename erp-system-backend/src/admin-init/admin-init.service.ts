import { Injectable } from '@nestjs/common';
import { AdminService } from 'src/admin/admin.service';

@Injectable()
export class AdminInitService {
  constructor(private readonly adminService: AdminService) {}

  async initializeAdmin() {
    const username = 'admin';
    const password = '12345';

    const adminExists = await this.adminService.checkCredentials(username, password);
    if (!adminExists) {
      await this.adminService.saveAdmin(username, password);
      // console.log('Admin user created: username=admin, password=12345');
    } else {
      console.log('Admin user already exists.');
    }
  }
}
