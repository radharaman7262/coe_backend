import { Test, TestingModule } from '@nestjs/testing';
import { SpecialEducatorController } from './special-educator.controller';
import { SpecialEducatorService } from './special-educator.service';

describe('SpecialEducatorController', () => {
  let controller: SpecialEducatorController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [SpecialEducatorController],
      providers: [SpecialEducatorService],
    }).compile();

    controller = module.get<SpecialEducatorController>(SpecialEducatorController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
