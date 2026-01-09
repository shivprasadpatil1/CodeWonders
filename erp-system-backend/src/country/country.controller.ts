import { Body, Controller, Get, NotFoundException, Param, Post, Put } from '@nestjs/common';
import { CountryService } from './country.service';
import { CountryEntity } from './country.entity/country.entity';

@Controller('country')
export class CountryController {
  constructor(private readonly countryService: CountryService) {}

  // @Get()
  // getAllCountries(): string {
  //   return this.countryService.getAllCountries();
  // }

  @Post('add')
  async create(@Body() country: CountryEntity): Promise<CountryEntity>{
    return this.countryService.create(country);
  }

    // Endpoint to get all countries
    @Get('get')
    async getCountries(): Promise<CountryEntity[]> {
      try {
        const countries = await this.countryService.getCountries();
        return countries; // Returns the list of countries
      } catch (error) {
        throw new Error('Error fetching countries');
      }
    }

    @Get('get/:id')
async getCountry(@Param('id') id: number): Promise<CountryEntity> {
  const country = await this.countryService.getCountryById(id);
  if (!country) {
    throw new NotFoundException(`Country with ID ${id} not found`);
  }
  console.log(country);  // Log the response to check what is being returned

  return country;
}

  
     // Endpoint to update a country by id
  @Put('update/:id')
  async update(@Param('id') id: number, @Body() country: CountryEntity): Promise<CountryEntity> {
    try {
      const updatedCountry = await this.countryService.update(id, country);
      if (!updatedCountry) {
        throw new NotFoundException(`Country with ID ${id} not found`); // If country not found
      }
      return updatedCountry; // Returns the updated country
    } catch (error) {
      throw new Error(`Error updating country with ID ${id}`);
    }
  }
}
