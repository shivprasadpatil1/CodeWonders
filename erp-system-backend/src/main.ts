import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { join } from 'path';
import * as express from 'express'
import { ServeStaticModule } from '@nestjs/serve-static';
import { DatabaseService } from './database/database.service';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.enableCors(); // Enable CORS

  
//  // Ensure database is created before TypeORM initializes
//  const databaseService = app.get(DatabaseService);
//  await databaseService.createDatabaseIfNotExists();

   // Define API routes first
   const httpAdapter = app.getHttpAdapter();

    // Ensure API routes take priority
  app.setGlobalPrefix('api'); // Prefix all API routes with '/api'

   // Serve static files from the React build folder
   ServeStaticModule.forRoot({
    rootPath: join(__dirname, '..', 'build'), // This is where your React app's build folder is located
  }),
  await app.listen(3000);
  console.log('Application is running on: http://localhost:3000');  
}
bootstrap();
