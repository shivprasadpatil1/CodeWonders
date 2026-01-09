import { Body, Controller, Get, Param, Post, Query, UseGuards } from '@nestjs/common';
import { InternsService } from './interns.service';
import { EnquiryEntity } from './enquiry/enquiry.entity';


@Controller('interns')
export class InternsController {
    constructor(private readonly internsService: InternsService,
     
   
    ) {}
  // Create a new enquiry
  @Post('upload')
  async create(@Body() enquiry: EnquiryEntity): Promise<EnquiryEntity> {
    return this.internsService.createEnquiry(enquiry);
  }
// Get all enquiries
  @Get('data')
  async findAll(): Promise<EnquiryEntity[]> {
    return this.internsService.findAll();
  }


  // Check if email, mobileno, alternate mobileno, familymobileno, or familyalternatemobileno already exists
@Get('check-details')
async checkDetails(
  @Query('email') email: string,
  @Query('mobileno') mobileno: string,
  @Query('alternatemobileno') alternatemobileno: string,
  @Query('familymobileno') familymobileno: string,
  @Query('familyalternatemobileno') familyalternatemobileno: string,
): Promise<{
  emailExists: boolean;
  mobilenoExists: boolean;
  alternatemobilenoExists: boolean;
  familymobilenoExists: boolean;
  familyalternatemobilenoExists: boolean;
}> {
  console.log(`Checking details for:
    email: ${email},
    mobileno: ${mobileno},
    alternatemobileno: ${alternatemobileno},
    familymobileno: ${familymobileno},
    familyalternatemobileno: ${familyalternatemobileno}`);

  const emailExists = email ? await this.internsService.checkUserExists('email', email) : false;
  const mobilenoExists = mobileno ? await this.internsService.checkUserExists('mobileno', mobileno) : false;
  const alternatemobilenoExists = alternatemobileno
    ? await this.internsService.checkUserExists('alternatemobileno', alternatemobileno)
    : false;
  const familymobilenoExists = familymobileno
    ? await this.internsService.checkUserExists('familymobileno', familymobileno)
    : false;
  const familyalternatemobilenoExists = familyalternatemobileno
    ? await this.internsService.checkUserExists('familyalternatemobileno', familyalternatemobileno)
    : false;

  return {
    emailExists,
    mobilenoExists,
    alternatemobilenoExists,
    familymobilenoExists,
    familyalternatemobilenoExists,
  };
}

  

  



    // // New API endpoint to add family data
    // @Post('add-family')
    // async addFamily(@Body() familyData: Family): Promise<Family> {
    //   return this.internsService.createFamily(familyData);  // Calls the service method to save family data
    // }
 
  // @Post('countries')
  // async addCountry(@Body('name') name: string): Promise<Country> {
  //   return this.internsService.addCountry(name);
  // }

  // @Get('countries')
  // async getCountries(): Promise<Country[]> {
  //   return this.internsService.findAllCountries();
  // }
}