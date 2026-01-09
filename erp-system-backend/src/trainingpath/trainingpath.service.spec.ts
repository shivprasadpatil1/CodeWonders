import { Test, TestingModule } from '@nestjs/testing';
import { TrainingpathService } from './trainingpath.service';

describe('TrainingpathService', () => {
  let service: TrainingpathService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [TrainingpathService],
    }).compile();

    service = module.get<TrainingpathService>(TrainingpathService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
