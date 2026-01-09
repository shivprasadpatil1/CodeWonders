import {
  Body,
  Controller,
  Get,
  NotFoundException,
  Param,
  Post,
  Put,
} from '@nestjs/common';
import { DesignationService } from './designation.service';
import { DesignationEntity } from './designation.entity/designation.entity';

@Controller('designation')
export class DesignationController {
  constructor(private readonly designationService: DesignationService) {}

  // add designation
  @Post('add')
  async create(
    @Body() designation: DesignationEntity,
  ): Promise<DesignationEntity> {
    return this.designationService.create(designation);
  }

  // to get all designation
  @Get('get')
  async getDesignation(): Promise<DesignationEntity[]> {
    try {
      const designations = await this.designationService.getDesignations();
      return designations; // return list of designations
    } catch (error) {
      throw new Error('Error fetching designations');
    }
  }

  // get designation by id
  @Get('getbyid/:id')
  async getDesignationById(
    @Param('id') id: number,
  ): Promise<DesignationEntity> {
    const designation = await this.designationService.getDesignationByID(id);
    if (!designation) {
      throw new NotFoundException(`Designation with ID ${id} not found`);
    }
    console.log(designation); // Log the response to check what is being returned

    return designation;
  }

//   update a designation by id
@Put('update/:id')
async update(@Param('id') id: number, @Body() designation: DesignationEntity): Promise<DesignationEntity> {
    try {
        const updatedDesignation = await this.designationService.update(id, designation);
        if(!updatedDesignation){
            throw new NotFoundException(`Designation with ID ${id} not found`);
        }

        return updatedDesignation;
    } catch (error) {
        throw new Error(`Error updating designation with ID ${id}`)
    }
}
}
