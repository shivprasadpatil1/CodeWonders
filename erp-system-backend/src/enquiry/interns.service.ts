import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';

import { Repository } from 'typeorm';
import { EnquiryEntity } from './enquiry/enquiry.entity';
import { Intern } from './internsdetails/intern.entity';
import { Familys } from './family/family.entity';
import { CountryEntity } from 'src/country/country.entity/country.entity';
@Injectable()
export class InternsService {
   constructor(
    @InjectRepository(EnquiryEntity)
    private readonly enquiryRepository: Repository<EnquiryEntity>,

    @InjectRepository(Intern)
    private readonly internRepository: Repository<Intern>,

    @InjectRepository(CountryEntity)
    private readonly countryRepository: Repository<CountryEntity>,

    @InjectRepository(Familys) // Inject Family repository
    private readonly familyRepository: Repository<Familys>, // Add Family repository
  
  ){}
  async createEnquiry(createEnquiryData: Partial<EnquiryEntity>) {
    // Step 1: Create the EnquiryEntity
    const enquiry = this.enquiryRepository.create(createEnquiryData);
    await this.enquiryRepository.save(enquiry);

        // Step 2: Create the Family entities
        const families = createEnquiryData.familyDetails?.map((familyData) => {
          const family = this.familyRepository.create({
            ...familyData,
            enquiry: enquiry, // Link the family to the created enquiry
          });
          return family;
        }) || [];
        await this.familyRepository.save(families);

    // Step 3: Create the associated Intern records
    const interns = createEnquiryData.interns?.map((internData) => {
      const intern = this.internRepository.create({
        ...internData,
        enquiry: enquiry,  // Link intern to the created enquiry
      });
      return intern;
    }) || [];

    // Step 3: Save the Interns and return the enquiry
    await this.internRepository.save(interns);
    return enquiry;  // You can also return the enquiry with associated interns
  }

  
    // Get all enquiries
    async findAll() {

       try{
        const interns = await this.enquiryRepository.find({
        relations: ['interns', 'familyDetails']
       });

       return interns;
      }
       catch (error)
       {
          throw new Error(`Error Fetching: ${error.message}`)
       }

    }
    // Get enquiry by ID
    async findOne(id: number):Promise<EnquiryEntity> {
        return this.enquiryRepository.findOne({where: {id}})
    }


    async checkUserExists(field: string, value: string): Promise<boolean> {
      if (!value) return false; // If value is empty, return false
    
      let columnName: string;
    
      // Map query parameter names to entity column names
      switch (field) {
        case 'email':
          columnName = 'email';
          // Check in enquiryRepository
          return !!(await this.enquiryRepository.findOne({
            where: { [columnName]: value },
          }));
        case 'mobileno':
          columnName = 'mobileno';
          // Check in enquiryRepository
          return !!(await this.enquiryRepository.findOne({
            where: { [columnName]: value },
          }));
        case 'alternatemobileno':
          columnName = 'alternatemobileno';
          // Check in enquiryRepository
          return !!(await this.enquiryRepository.findOne({
            where: { [columnName]: value },
          }));
        case 'familymobileno':
          columnName = 'familymobileno';
          // Check in familyRepository
          return !!(await this.familyRepository.findOne({
            where: { [columnName]: value },
          }));
        case 'familyalternatemobileno':
          columnName = 'familyalternatemobileno';
          // Check in familyRepository
          return !!(await this.familyRepository.findOne({
            where: { [columnName]: value },
          }));
        default:
          throw new Error(`Unknown field: ${field}`);
      }
    }
    
    
    // async addCountry(countryname: string): Promise<Country> {
    //   const country = this.countryRepository.create({ countryname });
    //   return this.countryRepository.save(country);
    // }
  
    // async findAllCountries(): Promise<Country[]> {
    //   return this.countryRepository.find();
    // }


    
}