import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { CategoriesModule } from './categories/categories.module';
import { ArticulosModule } from './articulos/articulos.module';

@Module({
  imports: [CategoriesModule, ArticulosModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
