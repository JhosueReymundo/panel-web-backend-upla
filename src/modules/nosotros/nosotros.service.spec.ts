import { Test, TestingModule } from '@nestjs/testing';
import { NosotrosService } from './nosotros.service';

describe('NosotrosService', () => {
  let service: NosotrosService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [NosotrosService],
    }).compile();

    service = module.get<NosotrosService>(NosotrosService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
