import { Test, TestingModule } from '@nestjs/testing';
import { SpecialEducatorService } from './special-educator.service';

describe('SpecialEducatorService', () => {
  let service: SpecialEducatorService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [SpecialEducatorService],
    }).compile();

    service = module.get<SpecialEducatorService>(SpecialEducatorService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
