
import {
    BadRequestException,
    Body,
    Controller,
    Get,
    InternalServerErrorException,
    NotFoundException,
    Param,
    Post,
    Put,
  } from '@nestjs/common';
  import { VillageCityService } from './villagecity.service';
import { VillagecityEntity } from './villagecity.entity/villagecity.entity';
  
  @Controller('villagecity')
  export class VillageCityController {
    constructor(private readonly villageCityService: VillageCityService) {}
  
    // Create new village or city
    @Post('add')
    async addVillageCity(
      @Body() villageCityData: { villagecityname: string; talukaid: number },
    ): Promise<VillagecityEntity> {
      if (!villageCityData.villagecityname || !villageCityData.talukaid) {
        throw new BadRequestException('Invalid data: name and talukaId are required');
      }
      return this.villageCityService.create(villageCityData);
    }
  
    // Get all villages and cities
    @Get('all')
    async getVillageCities(): Promise<VillagecityEntity[]> {
      try {
        const villageCities = await this.villageCityService.getAll();
        return villageCities;
      } catch (error) {
        throw new InternalServerErrorException('Error fetching villages and cities');
      }
    }
  
    // Fetch village or city by id
    @Get('get/:id')
    async getVillageCity(@Param('id') id: number): Promise<VillagecityEntity> {
      const villageCity = await this.villageCityService.getById(id);
      if (!villageCity) {
        throw new NotFoundException(`Village or City with ID ${id} not found`);
      }
      return villageCity;
    }
  
    // Fetch villages or cities by taluka id
    @Get('taluka/:talukaId')
    async getVillageCitiesByTaluka(@Param('talukaId') talukaId: number) {
      return await this.villageCityService.getByTalukaId(talukaId);
    }
  
    // Update village or city by id
    @Put('update/:id')
    async update(
      @Param('id') id: number,
      @Body() villageCityData: { name?: string; talukaId?: number },
    ): Promise<VillagecityEntity> {
      try {
        const updatedVillageCity = await this.villageCityService.update(id, villageCityData);
        if (!updatedVillageCity) {
          throw new NotFoundException(`Village or City with ID ${id} not found`);
        }
        return updatedVillageCity; // Returns the updated village or city
      } catch (error) {
        throw new InternalServerErrorException(`Error updating village or city with ID ${id}`);
      }
    }
  }
  