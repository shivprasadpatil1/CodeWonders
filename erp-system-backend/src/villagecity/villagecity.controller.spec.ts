import { Test, TestingModule } from '@nestjs/testing';
import { VillagecityController } from './villagecity.controller';

describe('VillagecityController', () => {
  let controller: VillagecityController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [VillagecityController],
    }).compile();

    controller = module.get<VillagecityController>(VillagecityController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
