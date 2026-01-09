import { Module } from '@nestjs/common';
import { UniversityController } from './university.controller';
import { UniversityEntity } from './university.entity/university.entity';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UniversityService } from './university.service';

@Module({
  imports: [TypeOrmModule.forFeature([UniversityEntity])],
  controllers: [UniversityController],
  providers: [UniversityService],
})
export class UniversityModule {}
