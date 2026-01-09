import {
  Controller,
  Get,
  Param,
  Post,
  Body,
  HttpException,
  HttpStatus,
  NotFoundException,
  Put,
} from '@nestjs/common';
import { StateService } from './state.service';
import { StateEntity } from './state.entity/state.entity';

@Controller('state')
export class StateController {
  constructor(private readonly stateService: StateService) {}

  // Endpoint to add a new state
  @Post('add')
  async addState(
    @Body() stateData: { statename: string; countryid: number },
  ): Promise<StateEntity> {
    return this.stateService.create(stateData);
  }

  @Get('allStates') // Renamed from 'all' to 'allStates'
  async getAllStates(): Promise<StateEntity[]> {
    try {
      const states = await this.stateService.getStates();
      return states; // Returns the list of states
    } catch (error) {
      throw new HttpException(
        'Error fetching states',
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }
  // fetch by state id
  @Get('get/:id')
  async getState(@Param('id') id: number): Promise<StateEntity> {
    const state = await this.stateService.getStateById(id);
    if (!state) {
      throw new NotFoundException(`State with ID ${id} not found`);
    }
    console.log(state); // Log the response to check what is being returned
    return state;
  }

  // Endpoint to fetch states based on country ID
  @Get('country/:countryId')
  async getStates(@Param('countryId') countryId: number) {
    return await this.stateService.findStatesByCountry(countryId);
  }

   // Endpoint to update a state by id
    @Put('update/:id')
    async update(
      @Param('id') id: number,
      @Body() stateData: { statename?: string; countryid?: number },
    ): Promise<StateEntity> {
      try {
        const updatedState = await this.stateService.update(
          id,
          stateData,
        );
        if (!updatedState) {
          throw new NotFoundException(`State with ID ${id} not found`); // If country not found
        }
        return updatedState; // Returns the updated country
      } catch (error) {
        throw new Error(`Error updating state with ID ${id}`);
      }
    }

}
