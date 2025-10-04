import { Test, TestingModule } from '@nestjs/testing';
import { CategoryTranslationsController } from './category-translations.controller';

describe('CategoryTranslationsController', () => {
  let controller: CategoryTranslationsController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [CategoryTranslationsController],
    }).compile();

    controller = module.get<CategoryTranslationsController>(CategoryTranslationsController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
