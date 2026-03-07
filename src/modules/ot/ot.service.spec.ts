import { Test, TestingModule } from '@nestjs/testing';
import { OtService } from './ot.service';

describe('OtService', () => {
  let service: OtService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [OtService],
    }).compile();

    service = module.get<OtService>(OtService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
