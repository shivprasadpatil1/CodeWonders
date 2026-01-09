import { JwtGuard } from './jwt.guard';
import { Reflector } from '@nestjs/core';
import { JwtService } from '@nestjs/jwt';

// Mocking the dependencies
jest.mock('@nestjs/core', () => ({
  Reflector: jest.fn().mockImplementation(() => ({
    get: jest.fn(),
  })),
}));

jest.mock('@nestjs/jwt', () => ({
  JwtService: jest.fn().mockImplementation(() => ({
    sign: jest.fn(),
  })),
}));

describe('JwtGuard', () => {
  let jwtGuard: JwtGuard;
  let reflector: Reflector;
  let jwtService: JwtService;

  beforeEach(() => {
    // Create mocked instances
    reflector = new Reflector();
    jwtService = new JwtService();
    
    // Create instance of JwtGuard with mocked dependencies
    jwtGuard = new JwtGuard(reflector, jwtService);
  });

  it('should be defined', () => {
    expect(jwtGuard).toBeDefined();
  });
});
