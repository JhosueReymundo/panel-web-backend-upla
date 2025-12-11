import { Test, TestingModule } from '@nestjs/testing';
import { DocumentogestionService } from './documentogestion.service';

describe('DocumentogestionService', () => {
  let service: DocumentogestionService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [DocumentogestionService],
    }).compile();

    service = module.get<DocumentogestionService>(DocumentogestionService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
