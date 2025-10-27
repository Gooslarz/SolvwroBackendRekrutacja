import { IsNotEmpty, IsString } from 'class-validator';

export class CreateCocktailDto {
  @IsString()
  @IsNotEmpty()
  name: string;

  @IsString()
  @IsNotEmpty()
  category: string;

  @IsString()
  @IsNotEmpty()
  instructions: string;

  @IsNotEmpty()
  ingredients: [ingredient_id: number, amount: number];
}
