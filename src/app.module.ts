import { CategoryController } from './category/category.controller';
import { PrismaModule } from './prisma/prisma.module';
import { PrismaService } from './prisma/prisma.service';
import { CategoryService } from './category/category.service';
import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';

@Module({
  imports: [
    PrismaModule,],
  controllers: [
    CategoryController, AppController],
  providers: [
    PrismaService, CategoryService, AppService],
})
export class AppModule { }
