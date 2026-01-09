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
import { TalukaService } from './taluka.service';
import { TalukaEntity } from './taluka.entity/taluka.entity';

@Controller('taluka')
export class TalukaController {
  constructor(private readonly talukaService: TalukaService) {}

  // Add Taluka
  @Post('add')
  async addTaluka(
    @Body() talukaData: { talukaname: string; districtid: number },
  ): Promise<TalukaEntity> {
    return this.talukaService.create(talukaData);
  }

  // get all taluka

  @Get('allTaluka')
  async getTalukas(): Promise<TalukaEntity[]> {
    try {
      const talukas = await this.talukaService.getTalukas();
      return talukas;
    } catch (error) {
      throw new HttpException(
        'Error fetching taluka',
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  //  fetch by  taluka id
  @Get('get/:id')
  async getTaluka(@Param('id') id: number): Promise<TalukaEntity> {
    const taluka = await this.talukaService.getTalukaById(id);
    if (!taluka) {
      throw new NotFoundException(`State with ID ${id} not found`);
    }
    console.log(taluka); // Log the response to check what is being returned
    return taluka;
  }

  // fetch district based on state id
  @Get('district/:districtId')
  async getTalukabyid(@Param('districtId') districtId: number) {
    return await this.talukaService.findTalukaByDistrict(districtId);
  }

  // Endpoint to update a country by id
  @Put('update/:id')
  async update(
    @Param('id') id: number,
    @Body() talukaData: { talukaname?: string; districtid?: number },
  ): Promise<TalukaEntity> {
    try {
      const updatedTaluka = await this.talukaService.update(id, talukaData);
      if (!updatedTaluka) {
        throw new NotFoundException(`Taluka with ID ${id} not found`); // If country not found
      }
      return updatedTaluka; // Returns the updated country
    } catch (error) {
      throw new Error(`Error updating taluka with ID ${id}`);
    }
  }
}
