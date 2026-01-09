import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { StateEntity } from 'src/state/state.entity/state.entity';
import { Repository } from 'typeorm';
import { DistrictEntity } from './district.entity/district.entity';

@Injectable()
export class DistrictService {
  constructor(
    @InjectRepository(StateEntity)
    private readonly stateRepository: Repository<StateEntity>,
    @InjectRepository(DistrictEntity)
    private readonly districtRepository: Repository<DistrictEntity>,
  ) {}

  //  Create new District
  async create(districtData: {
    districtname: string;
    stateid: number;
  }): Promise<DistrictEntity> {
    const state = await this.stateRepository.findOne({
      where: { id: districtData.stateid },
    });
    if (!state) {
      throw new Error('State Not Found');
    }

    const district = new DistrictEntity();
    district.districtname = districtData.districtname;
    district.state = state;

    return this.districtRepository.save(district);
  }

  async findDistrictByState(stateId: number): Promise<DistrictEntity[]> {
    return this.districtRepository.find({ where: { state: { id: stateId } } });
  }

  // Fetch all districts
  async getDistricts(): Promise<DistrictEntity[]> {
    try {
      return this.districtRepository.find({
        relations: ['state'], // This ensures the related country data is fetched
      });
    } catch (error) {
      throw new Error('Error fetching states');
    }
  }

  // Fetch a state by its ID
  async getDistrictById(id: number): Promise<DistrictEntity> {
    const district = await this.districtRepository.findOne({
      where: { id },
      relations: ['state'],
    });
    if (!district) {
      throw new NotFoundException(`State with ID ${id} not found`);
    }
    return district;
  }

  async update(
    id: number,
    districtData: { districtname?: string; stateid?: number },
  ): Promise<DistrictEntity> {
    // find existing district
    const existingDistrict = await this.districtRepository.findOne({
      where: { id },
      relations: ['state'], // Fetch the related state
    });
    if (!existingDistrict) {
      throw new Error('District not found');
    }

    // Update the districtname if provided
    if (districtData.districtname) {
      existingDistrict.districtname = districtData.districtname;
    }

    // Update the state if stateid is provided
    if (districtData.stateid) {
      const newState = await this.stateRepository.findOne({
        where: { id: districtData.stateid },
      });

      if (!newState) {
        throw new Error('State not found');
      }

      existingDistrict.state = newState;
    }

    return this.districtRepository.save(existingDistrict);
  }
}
