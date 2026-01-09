
import { Body, Controller, Get, HttpException, HttpStatus, NotFoundException, Param, Post, Put, Query } from '@nestjs/common';
import { CollegeReferralService } from './college-referral.service';
import { CollegeReferralEntity } from 'src/college-referral/college-referral.entity/college-referral.entity';

@Controller('college-referral')
export class CollegeReferralController {
  constructor(private readonly collegeReferralService: CollegeReferralService) {}

  // Endpoint to create a new college referral
  @Post('add')
  async addReferral(@Body() collegeReferral: CollegeReferralEntity) {
    try {
      const createdReferral = await this.collegeReferralService.create(collegeReferral);
      return createdReferral;
    } catch (error) {
      console.error('Error adding referral:', error);
      throw new HttpException('Internal server error', HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }
  // Endpoint to get all college referrals
  @Get('get')
  async getCollegeReferrals(): Promise<CollegeReferralEntity[]> {
    try {
      const collegeReferrals = await this.collegeReferralService.getCollegeReferrals();
      console.log(collegeReferrals); // Log the college referrals fetched
      return collegeReferrals;
    } catch (error) {
      throw new Error('Error fetching college referrals');
    }
  }
  @Get('collegename/:id')
     async getReferralByCollegeName(@Param('id') collegename: string) {
      return this.collegeReferralService.getReferralByCollegeName(collegename);
    }
  
  // Endpoint to get a college referral by ID
  @Get('get/:id')
  async getCollegeReferral(@Param('id') id: number): Promise<CollegeReferralEntity> {
    const collegeReferral = await this.collegeReferralService.getCollegeReferralById(id);
    if (!collegeReferral) {
      throw new NotFoundException(`College referral with ID ${id} not found`);
    }
    console.log(collegeReferral); // Log the response to check what is being returned
    return collegeReferral;
  }

  // Endpoint to update a college referral by ID
  @Put('update/:id')
  async update(@Param('id') id: number, @Body() collegeReferral: CollegeReferralEntity): Promise<CollegeReferralEntity> {
    try {
      const updatedCollegeReferral = await this.collegeReferralService.update(id, collegeReferral);
      if (!updatedCollegeReferral) {
        throw new NotFoundException(`College referral with ID ${id} not found`);
      }
      return updatedCollegeReferral; // Return the updated college referral
    } catch (error) {
      throw new Error(`Error updating college referral with ID ${id}`);
    }
  }

  @Get('check-details')
  async checkDetails(
    @Query('email') email: string,
    @Query('phone') phone: string,
    @Query('altPhone') altPhone: string,
  ): Promise<{ emailExists: boolean, phoneExists: boolean, altPhoneExists: boolean }> {
    console.log(`Checking if email: ${email}, phone: ${phone}, altPhone: ${altPhone} exists...`);
    const emailExists = await this.collegeReferralService.checkUserExists('email', email);
    const phoneExists = await this.collegeReferralService.checkUserExists('phone', phone);
    const altPhoneExists = altPhone ? await this.collegeReferralService.checkUserExists('altPhone', altPhone) : false;
    return {
      emailExists,
      phoneExists,
      altPhoneExists,
    };
  }
}
 