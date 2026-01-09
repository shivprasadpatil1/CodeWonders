import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { UniversityEntity } from './university.entity/university.entity';

@Injectable()
export class UniversityService {
  constructor(
    @InjectRepository(UniversityEntity)
    private readonly universityRepository: Repository<UniversityEntity>
  ) {}

  // Create a new university
  async create(university: UniversityEntity): Promise<UniversityEntity> {
    console.log(university); // Check if university name and address are passed correctly
    return this.universityRepository.save(university);
  }

  // Get all universities
  async getUniversities(): Promise<UniversityEntity[]> {
    const universities = await this.universityRepository.find();
    return universities;
  }

  // Update a university
  async update(id: number, university: UniversityEntity): Promise<UniversityEntity> {
    // Find the existing university
    const existingUniversity = await this.universityRepository.findOneBy({ id });
    if (!existingUniversity) {
      throw new Error('University not found');
    }

    // Update fields
    existingUniversity.universityname = university.universityname || existingUniversity.universityname;
    existingUniversity.address = university.address || existingUniversity.address;

    return this.universityRepository.save(existingUniversity);
  }

  // Get a university by its ID
  async getUniversityById(id: number): Promise<UniversityEntity> {
    const university = await this.universityRepository.findOneBy({ id });

    if (!university) {
      throw new Error(`University with ID ${id} not found`);
    }

    return university;
  }
}