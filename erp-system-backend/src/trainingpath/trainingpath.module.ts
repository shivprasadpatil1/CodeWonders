import { Module } from '@nestjs/common';
import { MulterModule } from '@nestjs/platform-express';
import { TypeOrmModule } from '@nestjs/typeorm';
import { TrainingPath } from './trainingpath/trainingPath.entity';
import { TrainingPathController } from './trainingpath.controller';
import { TrainingPathService } from './trainingpath.service';
import { Category } from 'src/trainingcategory/category.entity/category.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([TrainingPath, Category]),
    // MulterModule.register({
    //   dest: './uploads/syllabus', // Directory where files will be stored
    // }),
  ],
  controllers: [TrainingPathController],
  providers: [TrainingPathService],
})
export class TrainingPathModule {}
