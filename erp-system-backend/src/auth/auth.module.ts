// src/auth/auth.module.ts

import { Module } from '@nestjs/common';
import { JwtStrategy } from './jwt/jwt.strategy'; // Import the JwtStrategy
import { PassportModule } from '@nestjs/passport'; // Passport module for authentication
import { JwtModule } from '@nestjs/jwt'; // JWT module for token creation
import { ConfigModule, ConfigService } from '@nestjs/config';
import { AuthService } from './auth.service';

@Module({
  imports: [
    PassportModule.register({ defaultStrategy: 'jwt' }), // Set 'jwt' as the default strategy for Passport
    JwtModule.registerAsync({
          imports:[ConfigModule],
          inject:[ConfigService],
          useFactory: async (configService: ConfigService) => ({
            secret: configService.get<string>('JWT_SECRET'),
            signOptions: { expiresIn: configService.get<string>('JWT_EXPIRES_IN') },
          })
        }),
  ],
  providers: [JwtStrategy, AuthService], // Register the JwtStrategy here
  exports: [PassportModule, JwtModule], // Export the modules so they can be used elsewhere
})
export class AuthModule {}
