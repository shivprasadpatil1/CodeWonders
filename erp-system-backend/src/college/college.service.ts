import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CollegeEntity } from './college.entity/college.entity';
import { CollegepersonEntity } from './collegeperson.entity/collegeperson.entity';
import { CollegecourseEntity } from './collegecourse.entity/collegecourse.entity';

@Injectable()
export class CollegeService {
  constructor(
    @InjectRepository(CollegeEntity)
    private readonly collegeRepository: Repository<CollegeEntity>,
    @InjectRepository(CollegepersonEntity)
    private readonly collegepersonRepository: Repository<CollegepersonEntity>,
    @InjectRepository(CollegecourseEntity)
    private readonly collegecourseRepository: Repository<CollegecourseEntity>,
  ) {}

  // Find college by name or email to check for duplicates
  async findCollegeByNameOrEmail(collegename: string, collegeemail: string) {
    return this.collegeRepository.findOne({
      where: [{ collegename }, { collegeemail }],
    });
  }

  // Create college and associated persons and courses
  async createCollege(data: any) {
    const {
      collegename,
      university,
      collegecampus,
      collegeaddress,
      collegecountry,
      collegestate,
      collegedistrict,
      collegetaluka,
      collegecity,
      collegepincode,
      collegephoneno,
      collegeemail,
      collegestatus,
      collegePersons,
      collegeCourses,
    } = data;
  
    // Log the incoming data
    console.log('Received college data:', data);

    // Create the college entity
    const college = this.collegeRepository.create({
      collegename,
      university,
      collegecampus,
      collegeaddress,
      collegecountry,
      collegestate,
      collegedistrict,
      collegetaluka,
      collegecity,
      collegepincode,
      collegephoneno,
      collegeemail,
      collegestatus,
    });

    // Save the college entity
    await this.collegeRepository.save(college);

    // Process and save related college persons
    if (collegePersons && Array.isArray(collegePersons)) {
      const persons = collegePersons.map(person => {
        const collegePerson = this.collegepersonRepository.create({
          collegepersonname: person.collegepersonname,
          collegepersondesignation: person.collegepersondesignation,
          collegepersonmobileno: person.collegepersonmobileno,
          collegepersonemail: person.collegepersonemail,
          college: college, // Associate the college entity with the person
        });
        return collegePerson;
      });
      await this.collegepersonRepository.save(persons);
    }

    // Process and save related college courses
    if (collegeCourses && Array.isArray(collegeCourses)) {
      const courses = collegeCourses.map(course => {
        const collegeCourse = this.collegecourseRepository.create({
          collegecoursename: course.collegecoursename,
          collegecourseduration: course.collegecourseduration,
          internshipapplicability: course.internshipapplicability,
          internshipduration: course.internshipduration,
          studentintake: course.studentintake,
          collegecoursehodname: course.collegecoursehodname,
          collegecoursehodno: course.collegecoursehodno,
          collegecoursehodemail: course.collegecoursehodemail,
          college: college, // Associate the college entity with the course
        });
        return collegeCourse;
      });
      await this.collegecourseRepository.save(courses);
    }

    return { message: 'College created successfully!' };
  }

  // Get all colleges with their related persons and courses
  async getAllColleges() {
    try {
      // Example: Fetch all colleges from the database (e.g., with TypeORM)
      const colleges = await this.collegeRepository.find({
        relations: ['collegePersons', 'collegeCourses'], // Fetch associated data as well
      });
      
      return colleges;
    } catch (error) {
      throw new Error(`Error fetching colleges: ${error.message}`);
    }
  }
}
