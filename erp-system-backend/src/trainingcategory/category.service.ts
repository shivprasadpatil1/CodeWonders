import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Category } from './category.entity/category.entity';


@Injectable()
export class CategoryService {
  constructor(
    @InjectRepository(Category)
    private readonly categoryRepository: Repository<Category>,
  ) {}

  // Create a new category
  async create(categoryData: Partial<Category>): Promise<Category> {
    const category = this.categoryRepository.create(categoryData);
    return await this.categoryRepository.save(category);
  }

 
  // Get all categories
  async getCategories(): Promise<Category[]> {
    const categories = await this.categoryRepository.find();
    return categories;
  }

  // Update a category
  async update(id: number, category: Category): Promise<Category> {
    // Find the existing category
    const existingCategory = await this.categoryRepository.findOneBy({ id });
    if (!existingCategory) {
      throw new Error('Category not found');
    }

    // Update fields
    existingCategory.categoryname = category.categoryname || existingCategory.categoryname;

    return this.categoryRepository.save(existingCategory);
  }

  // Get a category by its ID
  async getCategoryById(id: number): Promise<Category> {
    const category = await this.categoryRepository.findOneBy({ id });

    if (!category) {
      throw new Error(`Category with ID ${id} not found`);
    }

    return category;
  }
}