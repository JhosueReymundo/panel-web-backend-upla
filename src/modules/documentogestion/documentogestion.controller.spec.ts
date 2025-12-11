import { Test, TestingModule } from '@nestjs/testing';
import { DocumentogestionController } from './documentogestion.controller';
import { DocumentogestionService } from './documentogestion.service';

describe('DocumentogestionController', () => {
  let controller: DocumentogestionController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [DocumentogestionController],
      providers: [DocumentogestionService],
    }).compile();

    controller = module.get<DocumentogestionController>(DocumentogestionController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
