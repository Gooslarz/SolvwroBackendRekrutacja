import { Injectable } from '@nestjs/common';
import { CreateIngredientDto } from './dto/create-ingredient.dto';
import { UpdateIngredientDto } from './dto/update-ingredient.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Ingredient } from './entities/ingredient.entity';
import * as fs from 'node:fs';

@Injectable()
export class IngredientsService {
  constructor(
    @InjectRepository(Ingredient)
    private readonly ingredientRepository: Repository<Ingredient>,
  ) {}

  async create(createIngredientDto: CreateIngredientDto): Promise<Ingredient> {
    const ingredient: Ingredient = new Ingredient();
    ingredient.name = createIngredientDto.name;
    ingredient.description = createIngredientDto.description;
    ingredient.isAlcohol = createIngredientDto.isAlcohol;
    const ingredientImage = fs.readFileSync(createIngredientDto.image);                                  //in real world, should probably be just a link to a server where the image is stored
    const blob = Buffer.from(ingredientImage).toString('base64');                                       //should be decoded back when we want to display the image
    ingredient.image = blob;
    return await this.ingredientRepository.save(ingredient);
  }

  async findAll(): Promise<Ingredient[]> {
    return await this.ingredientRepository.find();
  }

  async findOne(id: number): Promise<Ingredient> {
    const ingredient = await this.ingredientRepository.findOneBy({ id });
    if (!ingredient) {
      throw new Error('Ingredient not found');
    } else {
      return ingredient;
    }
  }

  async update(
    id: number,
    updateIngredientDto: UpdateIngredientDto,
  ): Promise<Ingredient> {
    const ingredient: Ingredient = new Ingredient();
    ingredient.name = updateIngredientDto.name;
    ingredient.description = updateIngredientDto.description;
    ingredient.isAlcohol = updateIngredientDto.isAlcohol;
    const ingredientImage = fs.readFileSync(updateIngredientDto.image);
    const blob = Buffer.from(ingredientImage).toString('base64');
    ingredient.image = blob;
    ingredient.id = id;
    return await this.ingredientRepository.save(ingredient);
  }

  async remove(id: number) {
    await this.ingredientRepository.delete(id);
  }
}
