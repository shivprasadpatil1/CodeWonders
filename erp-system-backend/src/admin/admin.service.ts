import { Injectable, UnauthorizedException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import * as bcrypt from 'bcrypt';
import { Repository } from 'typeorm';
import { JwtService } from '@nestjs/jwt'; // Import JwtService

import { AdminEntity } from './admin.entity/admin.entity';

@Injectable()
export class AdminService {
  constructor(
    @InjectRepository(AdminEntity)
    private readonly adminEntityRepository: Repository<AdminEntity>,
    private readonly jwtService: JwtService, // Inject JwtService

  ) {

    
  }

  async saveAdmin(username: string, password: string): Promise<AdminEntity> {
    const hashedPassword = await bcrypt.hash(password, 10);
    const admin = new AdminEntity();
    admin.username = username;
    admin.password = hashedPassword;
    return await this.adminEntityRepository.save(admin);
  }

  async checkCredentials(username: string, password: string): Promise<boolean> {
    const admin = await this.adminEntityRepository.findOne({ where: { username } });
    if (!admin) return false;
    return bcrypt.compare(password, admin.password);
  }

// credential and token
  async login(username: string, password: string): Promise<{accessToken: string}> {
    const admin = await this.adminEntityRepository.findOne({ where: {username}});
    if(!admin) {
        throw new UnauthorizedException('Invalid Creadentials');
    }

    const isPasswordValid = await bcrypt.compare(password, admin.password);
    if(!isPasswordValid) {
        throw new UnauthorizedException('Invalid credentials')
    }

    const payload = {username: admin.username};
    const accessToken = this.jwtService.sign(payload);
    console.log("Generated Access Token:", accessToken);  // <-- This line logs the access token

    return {accessToken};
   
  }
  
}
