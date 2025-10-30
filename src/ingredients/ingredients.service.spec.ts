import { Test, TestingModule } from '@nestjs/testing';
import { IngredientsService } from './ingredients.service';
import { Repository } from 'typeorm';
import { Ingredient } from './entities/ingredient.entity';
import { getRepositoryToken } from '@nestjs/typeorm';
import * as fs from 'node:fs';

describe('IngredientsService', () => {
  let service: IngredientsService;
  let ingredientRepository: Repository<Ingredient>;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        IngredientsService,
        {
          provide: getRepositoryToken(Ingredient),
          useValue: {
            create: jest.fn(),
            save: jest.fn(),
            findOne: jest.fn(),
            update: jest.fn(),
            delete: jest.fn(),
          },
        },
      ],
    }).compile();

    service = module.get<IngredientsService>(IngredientsService);
    ingredientRepository = module.get<Repository<Ingredient>>(
      getRepositoryToken(Ingredient),
    );
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
  it('ingredientRepository should be defined', () => {
    expect(ingredientRepository).toBeDefined();
  });
  describe('createIngredient', () => {
    it('should create a new cocktail', async () => {
      await service.create({
        name: 'Test Ingredient',
        description: 'Test Description',
        isAlcohol: true,
        image: 'test/testImage.jpg',
      });
      expect(ingredientRepository.create).toHaveBeenCalledWith({       //this technically passes the test, but I cant figure out why it expects arguments in the incorrect order
        name: 'Test Ingredient',
        description: 'Test Description',
        isAlcohol: true,
        image: 'test/testImage.jpg',
      });
    });
  });
});
