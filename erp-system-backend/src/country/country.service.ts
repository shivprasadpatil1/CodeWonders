// import { Injectable } from '@nestjs/common';
// import { InjectRepository } from '@nestjs/typeorm';
// import { Repository } from 'typeorm';
// import { CountryEntity } from './country.entity/country.entity';

// @Injectable()
// export class CountryService {
 
//   constructor(
//     @InjectRepository(CountryEntity)
//     private readonly countryRepository: Repository<CountryEntity>
//   ){}

//   // Create a new country
//   async create(country: CountryEntity) : Promise<CountryEntity>{
//     return this.countryRepository.save(country)
//   }

//   // Get all countries
//   async getCountries(): Promise<CountryEntity[]> {
//     return this.countryRepository.find();
//   }

//   async update(id: number, country: CountryEntity): Promise<CountryEntity> {
//     // find existing country
//     const existingCountry = await this.countryRepository.findOneBy({id});
//     if(!existingCountry){
//       throw new Error('Contry not found')
//     }

//     // Update fields
//     existingCountry.countryname= country.countryname || existingCountry.countryname;
//     existingCountry.countryisocode = country.countryisocode || existingCountry.countryisocode;
//     existingCountry.countrycode = country.countrycode || existingCountry.countrycode;

//     return this.countryRepository.save(existingCountry)
//   }

//     // Method to get a country by its ID
//     async getCountryById(id: number): Promise<CountryEntity> {
//       const country = await this.countryRepository.findOneBy({id}); // This fetches the country based on ID
//       if (!country) {
//         throw new Error(`Country with ID ${id} not found`); // Optionally, throw an error if not found
//       }
//       return country;
//     }
  
// }

import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CountryEntity } from './country.entity/country.entity';
@Injectable()
export class CountryService {
  constructor(
    @InjectRepository(CountryEntity)
    private readonly countryRepository: Repository<CountryEntity>
  ){}
  // Create a new country
  async create(country: CountryEntity) : Promise<CountryEntity>{
    return this.countryRepository.save(country)
  }
  // Get all countries
  async getCountries(): Promise<CountryEntity[]> {
    const countries = await this.countryRepository.find();
    return countries.map((country) => {
      if (country.countrycode) {
        const countryCodeStr = String(country.countrycode); // Convert number to string
        if (!countryCodeStr.startsWith('+')) {
          country.countrycode = `+${countryCodeStr}`;
        }
      }
      return country;
    });
  }
  async update(id: number, country: CountryEntity): Promise<CountryEntity> {
    // find existing country
    const existingCountry = await this.countryRepository.findOneBy({id});
    if(!existingCountry){
      throw new Error('Contry not found')
    }
    // Update fields
    existingCountry.countryname= country.countryname || existingCountry.countryname;
    existingCountry.countryisocode = country.countryisocode || existingCountry.countryisocode;
   // Handle countrycode update
   if (country.countrycode && !country.countrycode.startsWith('+')) {
    existingCountry.countrycode = `+${country.countrycode}`;
  } else {
    existingCountry.countrycode = country.countrycode || existingCountry.countrycode;
  }
  return this.countryRepository.save(existingCountry);
}
    // Method to get a country by its ID
    async getCountryById(id: number): Promise<CountryEntity> {
      const country = await this.countryRepository.findOneBy({ id });
      if (!country) {
        throw new Error(`Country with ID ${id} not found`);
      }
      if (country.countrycode) {
        const countryCodeStr = String(country.countrycode); // Convert to string
        if (!countryCodeStr.startsWith('+')) {
          country.countrycode = `+${countryCodeStr}`;
        }
      }
      return country;
    }
}
