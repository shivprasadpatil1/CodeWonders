import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CollegeEntity } from './college.entity/college.entity';
import { CollegepersonEntity } from './collegeperson.entity/collegeperson.entity';
import { CollegecourseEntity } from './collegecourse.entity/collegecourse.entity';
import { DatabaseModule } from 'src/database/database.module';
import { CollegeController } from './college.controller';
import { CollegeService } from './college.service';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      CollegeEntity,
      CollegepersonEntity,
      CollegecourseEntity,
    ]),
    DatabaseModule,
  ],
  controllers: [CollegeController],
  providers: [CollegeService],
})
export class CollegeModule {}
