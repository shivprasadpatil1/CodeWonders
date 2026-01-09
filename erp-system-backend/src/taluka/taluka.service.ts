import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';

import { Repository } from 'typeorm';
import { DistrictEntity } from 'src/district/district.entity/district.entity';
import { TalukaEntity } from './taluka.entity/taluka.entity';

@Injectable()
export class TalukaService {

  constructor(
    @InjectRepository(DistrictEntity)
    private readonly districtrepository: Repository<DistrictEntity>,
    @InjectRepository(TalukaEntity)
    private readonly talukaRepository: Repository<TalukaEntity>
  ) {}

  // Create new Taluka
  async create(talukaData: {
    talukaname: string;
    districtid: number;
  }): Promise<TalukaEntity> {
    const district = await this.districtrepository.findOne({
      where: { id : talukaData.districtid},
    });
    if (!district) {
        throw new Error('Taluka Not Found')
    }

    const taluka = new TalukaEntity();
    taluka.talukaname = talukaData.talukaname;
    taluka.district = district
    return this.talukaRepository.save(taluka)
  }

  // fetch taluka by district
  async findTalukaByDistrict(districtid: number): Promise<TalukaEntity[]> {
    return this.talukaRepository.find({ where : {district: {id: districtid}}})
  }


  // fetch all taluka

  async getTalukas(): Promise<TalukaEntity[]>{
    try{
      return this.talukaRepository.find({
        relations: ['district'],  // related district data is fetched
      });
    } catch (error) {
      throw new Error('Error fetching taluka');
    }
  }

  // Fetch a taluka by its id
  async getTalukaById(id: number): Promise<TalukaEntity> {
    const taluka = await this.talukaRepository.findOne({
      where: {id},
      relations: ['district'],
    });

    if(!taluka) {
      throw new NotFoundException('District with ID ${id} not found')
    }
    return taluka;
  }

  //  update 
  async update(
    id: number,
    talukaData: {
      talukaname?: string; districtid?: number
    }, 
  ): Promise<TalukaEntity> {
    // find existing taluka
    const existingTaluka = await this.talukaRepository.findOne({
      where: {id},
      relations: ['district'],
    });
    if(!existingTaluka) {
      throw new Error('Taluka not found');
    }

    // update the talukaname if provided
    if(talukaData.talukaname) {
      existingTaluka.talukaname =  talukaData.talukaname;
    }

    // update the district if districtid is provide
    if(talukaData.districtid) {
      const newDistrict = await this.districtrepository.findOne({
        where: { id : talukaData.districtid},
      })

      if(!newDistrict) {
        throw new Error('Taluka not found');

      }
      existingTaluka.district = newDistrict;
    }
    return this.talukaRepository.save(existingTaluka);
  }
}
