import { Test, TestingModule } from '@nestjs/testing';
import { SpeechTherapistController } from './speech-therapist.controller';
import { SpeechTherapistService } from './speech-therapist.service';

describe('SpeechTherapistController', () => {
  let controller: SpeechTherapistController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [SpeechTherapistController],
      providers: [SpeechTherapistService],
    }).compile();

    controller = module.get<SpeechTherapistController>(SpeechTherapistController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
