import { IsNotEmpty, IsString } from 'class-validator';

export class UpdateCocktailDto {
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
  ingredients: [number, number];
}
