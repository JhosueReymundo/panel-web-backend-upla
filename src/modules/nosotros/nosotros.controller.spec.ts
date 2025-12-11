import { Test, TestingModule } from '@nestjs/testing';
import { NosotrosController } from './nosotros.controller';
import { NosotrosService } from './nosotros.service';

describe('NosotrosController', () => {
  let controller: NosotrosController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [NosotrosController],
      providers: [NosotrosService],
    }).compile();

    controller = module.get<NosotrosController>(NosotrosController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
