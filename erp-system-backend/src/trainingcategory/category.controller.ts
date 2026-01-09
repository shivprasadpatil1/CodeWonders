import { Controller, Post, Get, Body, Put, Param, NotFoundException } from '@nestjs/common';
import { CategoryService } from './category.service';
import { Category } from './category.entity/category.entity';

@Controller('category')
export class CategoryController {
  constructor(private readonly categoryService: CategoryService) {}

  // Endpoint to create a category
  @Post("add")
  async create(@Body() categoryData: Partial<Category>): Promise<Category> {
    return this.categoryService.create(categoryData);
  }

  // Endpoint to fetch all categories
  @Get('get')
  async getCategories(): Promise<Category[]> {
    try {
      const categories = await this.categoryService.getCategories();
      console.log(categories); // Log the categories fetched
      return categories;
    } catch (error) {
      throw new Error('Error fetching categories');
    }
  }

  // Endpoint to get a category by ID
  @Get('get/:id')
  async getCategory(@Param('id') id: number): Promise<Category> {
    const category = await this.categoryService.getCategoryById(id);
    if (!category) {
      throw new NotFoundException(`Category with ID ${id} not found`);
    }
    console.log(category); // Log the response to check what is being returned
    return category;
  }

  // Endpoint to update a category by ID
  @Put('update/:id')
  async update(@Param('id') id: number, @Body() category: Category): Promise<Category> {
    try {
      const updatedCategory = await this.categoryService.update(id, category);
      if (!updatedCategory) {
        throw new NotFoundException(`Category with ID ${id} not found`);
      }
      return updatedCategory; // Return the updated category
    } catch (error) {
      throw new Error(`Error updating category with ID ${id}`);
    }
  }
}