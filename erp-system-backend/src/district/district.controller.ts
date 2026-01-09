import {
  Body,
  Controller,
  Get,
  HttpException,
  HttpStatus,
  NotFoundException,
  Param,
  Post,
  Put,
} from '@nestjs/common';
import { DistrictService } from './district.service';
import { DistrictEntity } from './district.entity/district.entity';

@Controller('district')
export class DistrictController {
  constructor(private readonly districtService: DistrictService) {}

  // Add District
  @Post('add')
  async addDistrict(
    @Body() districtData: { districtname: string; stateid: number },
  ): Promise<DistrictEntity> {
    return this.districtService.create(districtData);
  }

  @Get('allDistricts')
  async getDistricts(): Promise<DistrictEntity[]> {
    try {
      const districts = await this.districtService.getDistricts();
      return districts;
    } catch (error) {
      throw new HttpException(
        'Error fetching states',
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  // fetch by district id
  @Get('get/:id')
  async getState(@Param('id') id: number): Promise<DistrictEntity> {
    const district = await this.districtService.getDistrictById(id);
    if (!district) {
      throw new NotFoundException(`State with ID ${id} not found`);
    }
    console.log(district); // Log the response to check what is being returned
    return district;
  }

  // fetch district based on state id
  @Get('state/:stateId')
  async getDistrict(@Param('stateId') stateId: number) {
    return await this.districtService.findDistrictByState(stateId);
  }

  // Endpoint to update a country by id
  @Put('update/:id')
  async update(
    @Param('id') id: number,
    @Body() districtData: { districtname?: string; stateid?: number },
  ): Promise<DistrictEntity> {
    try {
      const updatedDistrict = await this.districtService.update(
        id,
        districtData,
      );
      if (!updatedDistrict) {
        throw new NotFoundException(`District with ID ${id} not found`); // If country not found
      }
      return updatedDistrict; // Returns the updated country
    } catch (error) {
      throw new Error(`Error updating district with ID ${id}`);
    }
  }
}
