import { Body, Controller, Get, Post } from '@nestjs/common';
import { CollegeService } from './college.service';

@Controller('college')
export class CollegeController {
  constructor(private readonly collegeService: CollegeService) {}

  // Handle form submission for creating a college, college persons, and college courses
  @Post('create')
  async createCollege(@Body() body: any) {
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
    } = body;

    try {
      // Check if college with the same name or email exists
      const existingCollege = await this.collegeService.findCollegeByNameOrEmail(collegename, collegeemail);
      if (existingCollege) {
        return { message: 'College with this name or email already exists' };
      }

      // Call the service to create the college and associated entities
      const result = await this.collegeService.createCollege({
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
      });
      
      return result;  // Return success message
    } catch (error) {
      throw new Error(`Error creating college: ${error.message}`);
    }
  }

  // Handle fetching all college information
  @Get('all')
  async getAllColleges() {
    try {
      // Call the service to get all colleges
      const result = await this.collegeService.getAllColleges();
      return result;  // Return the list of all colleges
    } catch (error) {
      throw new Error(`Error fetching colleges: ${error.message}`);
    }
  }
}
