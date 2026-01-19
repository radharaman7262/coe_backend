import { Test, TestingModule } from '@nestjs/testing';
import { ClinicalPsychologistController } from './clinical-psychologist.controller';
import { ClinicalPsychologistService } from './clinical-psychologist.service';

describe('ClinicalPsychologistController', () => {
  let controller: ClinicalPsychologistController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [ClinicalPsychologistController],
      providers: [ClinicalPsychologistService],
    }).compile();

    controller = module.get<ClinicalPsychologistController>(
      ClinicalPsychologistController,
    );
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
