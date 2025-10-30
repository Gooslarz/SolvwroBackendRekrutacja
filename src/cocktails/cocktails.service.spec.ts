import { Test, TestingModule } from '@nestjs/testing';
import { CocktailsService } from './cocktails.service';
import { Repository } from 'typeorm';
import { Cocktail } from './entities/cocktail.entity';
import { getRepositoryToken } from '@nestjs/typeorm';
describe('CocktailsService', () => {
  let service: CocktailsService;
  let cocktailRepository: Repository<Cocktail>;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        CocktailsService,
        {
          provide: getRepositoryToken(Cocktail),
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

    service = module.get<CocktailsService>(CocktailsService);
    cocktailRepository = module.get<Repository<Cocktail>>(
      getRepositoryToken(Cocktail),
    );
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
  it('cocktailRepository should be defined', () => {
    expect(cocktailRepository).toBeDefined();
  });
  describe('createCocktail', () => {
    it('should call cocktailRepository.create with correct params', async () => {
      await service.create({
        name: 'Test Cocktail',
        category: 'Test Category',
        instructions: 'Test Instructions',
        ingredients: [2, 3],
      });

      expect(cocktailRepository.create).toHaveBeenCalledWith({
        name: 'Test Cocktail',
        category: 'Test Category',
        instructions: 'Test Instructions',
        ingredients: [2, 3],
      });
    });
  });
});
