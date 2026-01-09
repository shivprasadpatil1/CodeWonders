import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, In } from 'typeorm';
import { TrainingPath } from './trainingpath/trainingPath.entity';
import { Category } from 'src/trainingcategory/category.entity/category.entity';

@Injectable()
export class TrainingPathService {
  constructor(
    @InjectRepository(TrainingPath)
    private trainingPathRepository: Repository<TrainingPath>,

    @InjectRepository(Category)
    private categoryRepository: Repository<Category>,
  ) {}

  // Create a new Training Path (with file handling and category mapping)
  async create(trainingPathData: Partial<TrainingPath>): Promise<TrainingPath> {
    // Handle categories if provided as names
    if (trainingPathData.trainingpathcategories) {
      const categoryNames = trainingPathData.trainingpathcategories; // Array of category names
      const categories = await this.categoryRepository.find({
        where: { categoryname: In(categoryNames) },
      });

      // Map category names to category entities
      trainingPathData.categoryname = categories;
    }

    // Handle file path if a file is uploaded
    if (trainingPathData.trainingpathsyllabus) {
      trainingPathData.trainingpathsyllabus = trainingPathData.trainingpathsyllabus; // Save file path in the entity
    }

    // Create and save the new training path
    const trainingPath = this.trainingPathRepository.create(trainingPathData);
    return await this.trainingPathRepository.save(trainingPath);
  }

  // Get all Training Paths (including category relations)
  async findAll(): Promise<TrainingPath[]> {
    return this.trainingPathRepository.find({
      relations: ['categoryname'], // Include categories in the result
    });
  }

  // Fetch all existing training path titles
  async getAllTitles(): Promise<string[]> {
    const trainingPaths = await this.trainingPathRepository.find();
    return trainingPaths.map((path) => path.trainingpathtitle);
  }

  // Fetch all existing training path IDs
  async getAllIds(): Promise<number[]> {
    const trainingPaths = await this.trainingPathRepository.find();
    return trainingPaths.map((path) => path.trainingpathid);
  }
}
