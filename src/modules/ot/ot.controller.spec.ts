import { Test, TestingModule } from '@nestjs/testing';
import { OtController } from './ot.controller';
import { OtService } from './ot.service';

describe('OtController', () => {
  let controller: OtController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [OtController],
      providers: [OtService],
    }).compile();

    controller = module.get<OtController>(OtController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
