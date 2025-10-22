import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { CoctailModule } from './coctail/coctail.module';
import { IngredientModule } from './ingredient/ingredient.module';

@Module({
  imports: [CoctailModule, IngredientModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
