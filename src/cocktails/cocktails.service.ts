import { Injectable } from '@nestjs/common';
import { CreateCocktailDto } from './dto/create-cocktail.dto';
import { UpdateCocktailDto } from './dto/update-cocktail.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Cocktail } from './entities/cocktail.entity';
import { Repository } from 'typeorm';

@Injectable()
export class CocktailsService {
  constructor(
    @InjectRepository(Cocktail)
    private readonly cocktailRepository: Repository<Cocktail>,
  ) {}

  async create(createCocktailDto: CreateCocktailDto): Promise<Cocktail> {
    const cocktail: Cocktail = new Cocktail();
    cocktail.name = createCocktailDto.name;
    cocktail.category = createCocktailDto.category;
    cocktail.instructions = createCocktailDto.instructions;
    cocktail.ingredients = createCocktailDto.ingredients;
    return await this.cocktailRepository.save(cocktail);
  }

  async findAll(): Promise<Cocktail[]> {
    return await this.cocktailRepository.find();
  }

  async findOne(id: number): Promise<Cocktail> {
    const cocktail = await this.cocktailRepository.findOneBy({ id });
    if (!cocktail) {
      throw new Error('Cocktail not found');
    } else {
      return cocktail;
    }
  }

  async update(
    id: number,
    updateCocktailDto: UpdateCocktailDto,
  ): Promise<Cocktail> {
    const cocktail: Cocktail = new Cocktail();
    cocktail.name = updateCocktailDto.name;
    cocktail.category = updateCocktailDto.category;
    cocktail.instructions = updateCocktailDto.instructions;
    cocktail.ingredients = updateCocktailDto.ingredients;
    cocktail.id = id;                                                       //prolly unsafe af
    return await this.cocktailRepository.save(cocktail);
  }

  async remove(id: number):Promise<void> {
    await this.cocktailRepository.delete(id);
  }
}
