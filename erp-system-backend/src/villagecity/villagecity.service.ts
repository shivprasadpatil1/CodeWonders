import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { VillagecityEntity } from './villagecity.entity/villagecity.entity';
import { TalukaEntity } from 'src/taluka/taluka.entity/taluka.entity';

@Injectable()
export class VillageCityService {
  constructor(
    @InjectRepository(VillagecityEntity)
    private readonly villageCityRepository: Repository<VillagecityEntity>,
    @InjectRepository(TalukaEntity)  // Inject Taluka repository
    private readonly talukaRepository: Repository<TalukaEntity>
  ) {}

  // Create a new Village or City
  async create(villageCityData: { villagecityname: string; talukaid: number }): Promise<VillagecityEntity> {
    const taluka = await this.talukaRepository.findOne({ where: { id: villageCityData.talukaid } });

    if (!taluka) {
      throw new Error('Taluka not found');
    }

    const villageCity = new VillagecityEntity();
    villageCity.villagecityname = villageCityData.villagecityname;
    villageCity.taluka = taluka;  // Assign taluka instead of district

    return this.villageCityRepository.save(villageCity);
  }

  // Get all villages and cities
  async getAll(): Promise<VillagecityEntity[]> {
    return this.villageCityRepository.find({
      relations: ['taluka'],  // Fetch related taluka data
    });
  }

  // Fetch a village or city by its ID
  async getById(id: number): Promise<VillagecityEntity> {
    const villageCity = await this.villageCityRepository.findOne({
      where: { id },
      relations: ['taluka'],
    });
    if (!villageCity) {
      throw new NotFoundException(`Village or City with ID ${id} not found`);
    }
    return villageCity;
  }

  // Fetch villages or cities by taluka ID
  async getByTalukaId(talukaId: number): Promise<VillagecityEntity[]> {
    const taluka = await this.talukaRepository.findOne({ where: { id: talukaId } });
    if (!taluka) {
      throw new NotFoundException('Taluka not found');
    }

    return this.villageCityRepository.find({
      where: { taluka },
      relations: ['taluka'],
    });
  }

  // Update a village or city by ID
  async update(
    id: number,
    villageCityData: { name?: string; talukaId?: number }
  ): Promise<VillagecityEntity> {
    // Find the existing village or city
    const existingVillageCity = await this.villageCityRepository.findOne({
      where: { id },
      relations: ['taluka'],
    });
    if (!existingVillageCity) {
      throw new Error('Village or City not found');
    }

    // Update the name if provided
    if (villageCityData.name) {
      existingVillageCity.villagecityname = villageCityData.name;
    }

    // Update the taluka if talukaId is provided
    if (villageCityData.talukaId) {
      const newTaluka = await this.talukaRepository.findOne({
        where: { id: villageCityData.talukaId },
      });
      if (!newTaluka) {
        throw new Error('Taluka not found');
      }
      existingVillageCity.taluka = newTaluka;
    }

    return this.villageCityRepository.save(existingVillageCity);
  }
}
