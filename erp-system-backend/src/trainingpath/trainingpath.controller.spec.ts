import { Test, TestingModule } from '@nestjs/testing';
import { TrainingpathController } from './trainingpath.controller';

describe('TrainingpathController', () => {
  let controller: TrainingpathController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [TrainingpathController],
    }).compile();

    controller = module.get<TrainingpathController>(TrainingpathController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
