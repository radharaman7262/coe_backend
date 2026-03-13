import { Test, TestingModule } from '@nestjs/testing';
import { SpeechTherapistService } from './speech-therapist.service';

describe('SpeechTherapistService', () => {
  let service: SpeechTherapistService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [SpeechTherapistService],
    }).compile();

    service = module.get<SpeechTherapistService>(SpeechTherapistService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
