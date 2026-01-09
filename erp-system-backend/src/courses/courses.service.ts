import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CoursesEntity } from './courses.entity/courses.entity';

@Injectable()
export class CoursesService {
  constructor(
    @InjectRepository(CoursesEntity)
    private readonly courseRepository: Repository<CoursesEntity>,
  ) {}

  async findAll(): Promise<CoursesEntity[]> {
    return this.courseRepository.find();
  }

  async create(collegecoursename: string): Promise<CoursesEntity> {
    const newCourse = this.courseRepository.create({ collegecoursename });
    return this.courseRepository.save(newCourse);
  }
}