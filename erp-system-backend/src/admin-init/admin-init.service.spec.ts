import { Test, TestingModule } from '@nestjs/testing';
import { AdminInitService } from './admin-init.service';

describe('AdminInitService', () => {
  let service: AdminInitService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [AdminInitService],
    }).compile();

    service = module.get<AdminInitService>(AdminInitService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
