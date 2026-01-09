import { Body, Controller, Get, NotFoundException, Param, Post, Put } from '@nestjs/common';
import { UniversityService } from './university.service';
import { UniversityEntity } from './university.entity/university.entity';

@Controller('university')
export class UniversityController {
  constructor(private readonly universityService: UniversityService) {}

  // Endpoint to create a new university
  @Post('add')
  async create(@Body() university: UniversityEntity): Promise<UniversityEntity> {
    return this.universityService.create(university);
  }

  // Endpoint to get all universities
  @Get('get')
  async getUniversities(): Promise<UniversityEntity[]> {
    try {
      const universities = await this.universityService.getUniversities();
      console.log(universities); // Log the universities fetched
      return universities;
    } catch (error) {
      throw new Error('Error fetching universities');
    }
  }

  // Endpoint to get a university by ID
  @Get('get/:id')
  async getUniversity(@Param('id') id: number): Promise<UniversityEntity> {
    const university = await this.universityService.getUniversityById(id);
    if (!university) {
      throw new NotFoundException(`University with ID ${id} not found`);
    }
    console.log(university); // Log the response to check what is being returned
    return university;
  }

  // Endpoint to update a university by ID
  @Put('update/:id')
  async update(@Param('id') id: number, @Body() university: UniversityEntity): Promise<UniversityEntity> {
    try {
      const updatedUniversity = await this.universityService.update(id, university);
      if (!updatedUniversity) {
        throw new NotFoundException(`University with ID ${id} not found`);
      }
      return updatedUniversity; // Return the updated university
    } catch (error) {
      throw new Error(`Error updating university with ID ${id}`);
    }
  }
}