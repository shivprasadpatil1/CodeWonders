import { Body, Controller, Get, Post, HttpException, HttpStatus, NotFoundException, Param, Put } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CoursesEntity } from './courses.entity/courses.entity';

@Controller('courses')
export class CoursesController {
  constructor(
    @InjectRepository(CoursesEntity)
    private readonly courseRepository: Repository<CoursesEntity>,
  ) {}

  @Get('get')
  async getCourses(): Promise<CoursesEntity[]> {
    return this.courseRepository.find();
  }

  @Post('create')
  async addCourse(@Body() courseData: CoursesEntity): Promise<CoursesEntity> {
    const { collegecoursename } = courseData;

    if (!collegecoursename) {
      throw new HttpException(
        'Course name is required',
        HttpStatus.BAD_REQUEST,
      );
    }

    const existingCourse = await this.courseRepository.findOne({
      where: { collegecoursename },
    });

    if (existingCourse) {
      throw new HttpException(
        'Course already exists',
        HttpStatus.CONFLICT,
      );
    }

    const newcollegecoursename = this.courseRepository.create({ collegecoursename });
    return this.courseRepository.save(newcollegecoursename);
  }

  @Get('get/:id')
  async getCourse(@Param('id') id: number): Promise<CoursesEntity> {
    const course = await this.courseRepository.findOne({ where: { id } });
    if (!course) {
      throw new NotFoundException(`Course with ID ${id} not found`);
    }
    console.log(course); // Log the course being returned
    return course;
  }
  @Put('update/:id')
  async update(
    @Param('id') id: number,
    @Body() courseData: Partial<CoursesEntity>,
  ): Promise<CoursesEntity> {
    const { collegecoursename } = courseData;

    if (!collegecoursename) {
      throw new HttpException('Course name is required', HttpStatus.BAD_REQUEST);
    }

    const existingCourse = await this.courseRepository.findOne({ where: { id } });
    if (!existingCourse) {
      throw new NotFoundException(`Course with ID ${id} not found`);
    }

    existingCourse.collegecoursename = collegecoursename;

    try {
      return await this.courseRepository.save(existingCourse);
    } catch (error) {
      throw new Error(`Error updating course with ID ${id}`);
    }
  }
}
