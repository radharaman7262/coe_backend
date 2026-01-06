import { Test, TestingModule } from '@nestjs/testing';
import { ClinicalPhysiologistController } from './clinical-physiologist.controller';
import { ClinicalPhysiologistService } from './clinical-physiologist.service';

describe('ClinicalPhysiologistController', () => {
  let controller: ClinicalPhysiologistController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [ClinicalPhysiologistController],
      providers: [ClinicalPhysiologistService],
    }).compile();

    controller = module.get<ClinicalPhysiologistController>(ClinicalPhysiologistController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
