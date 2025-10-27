import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';

import { TypeOrmModule } from '@nestjs/typeorm';
import { CocktailsModule } from './cocktails/cocktails.module';
import { IngredientsModule } from './ingredients/ingredients.module';
import { Cocktail } from './cocktails/entities/cocktail.entity';
import { Ingredient } from './ingredients/entities/ingredient.entity';

@Module({
  imports: [
    CocktailsModule,
    IngredientsModule,
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: 'localhost',
      port: 5432,
      username: 'postgres',
      password: 'root',
      database: 'Cocktails',
      entities: [Cocktail, Ingredient],
    }),
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
