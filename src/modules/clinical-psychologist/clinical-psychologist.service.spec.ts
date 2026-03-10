import { Test, TestingModule } from '@nestjs/testing';
import { ClinicalPsychologistService } from './clinical-psychologist.service';

describe('ClinicalPsychologistService', () => {
  let service: ClinicalPsychologistService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [ClinicalPsychologistService],
    }).compile();

    service = module.get<ClinicalPsychologistService>(
      ClinicalPsychologistService,
    );
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
