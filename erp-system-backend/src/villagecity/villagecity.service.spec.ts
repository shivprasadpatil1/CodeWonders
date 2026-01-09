import { Test, TestingModule } from '@nestjs/testing';
import { VillagecityService } from './villagecity.service';

describe('VillagecityService', () => {
  let service: VillagecityService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [VillagecityService],
    }).compile();

    service = module.get<VillagecityService>(VillagecityService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
