import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { StateEntity } from './state.entity/state.entity';
import { CountryEntity } from 'src/country/country.entity/country.entity';

@Injectable()
export class StateService {
  
  constructor(
    @InjectRepository(StateEntity)
    private readonly stateRepository: Repository<StateEntity>,
    @InjectRepository(CountryEntity)
    private readonly countryRepository: Repository<CountryEntity>
  ) {}

  // Create a new State
  async create(stateData: { statename: string; countryid: number }): Promise<StateEntity> {
    const country = await this.countryRepository.findOne({ where: { id: stateData.countryid } });

    if (!country) {
      throw new Error('Country not found');
    }

    const state = new StateEntity();
    state.statename = stateData.statename;
    state.country = country;

    return this.stateRepository.save(state);
  }

  // // Fetch states by country id
  // async getStatesByCountryId(countryid: number): Promise<State[]> {
  //   const country = await this.countryRepository.findOne({ where: { id: countryid } });
  //   if (!country) {
  //     throw new NotFoundException('Country not found');
  //   }

  //   return this.stateRepository.find({ where: { country } });
  // }

   // Fetch states based on country ID
   async findStatesByCountry(countryId: number): Promise<StateEntity[]> {
    return this.stateRepository.find({ where: { country: { id: countryId } } });
  }
  // Fetch all states
  async getStates(): Promise<StateEntity[]> {
    try {
      return this.stateRepository.find({
        relations: ['country'],  // This ensures the related country data is fetched
      });
    } catch (error) {
      throw new Error('Error fetching states');
    }
  }

    // Fetch a state by its ID
    async getStateById(id: number): Promise<StateEntity> {
      const state = await this.stateRepository.findOne({
        where: { id },
        relations: ['country'],
      });
      if (!state) {
        throw new NotFoundException(`State with ID ${id} not found`);
      }
      return state;
    }
  
    async update(
        id: number,
        stateData: { statename?: string; countryid?: number },
      ): Promise<StateEntity> {
        // find existing district
        const existingState = await this.stateRepository.findOne({
          where: { id },
          relations: ['country'], // Fetch the related state
        });
        if (!existingState) {
          throw new Error('State not found');
        }
    
        // Update the districtname if provided
        if (stateData.statename) {
          existingState.statename = stateData.statename;
        }
    
        // Update the state if stateid is provided
        if (stateData.countryid) {
          const newCountry = await this.countryRepository.findOne({
            where: { id: stateData.countryid },
          });
    
          if (!newCountry) {
            throw new Error('Country not found');
          }
    
          existingState.country = newCountry;
        }
    
        return this.stateRepository.save(existingState);
      }
}
