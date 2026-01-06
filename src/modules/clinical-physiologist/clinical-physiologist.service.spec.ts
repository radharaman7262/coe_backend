import { Test, TestingModule } from '@nestjs/testing';
import { ClinicalPhysiologistService } from './clinical-physiologist.service';

describe('ClinicalPhysiologistService', () => {
  let service: ClinicalPhysiologistService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [ClinicalPhysiologistService],
    }).compile();

    service = module.get<ClinicalPhysiologistService>(ClinicalPhysiologistService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
