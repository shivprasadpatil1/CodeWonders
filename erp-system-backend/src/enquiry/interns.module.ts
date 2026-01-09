import { Familys } from './family/family.entity';
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { InternsController } from './interns.controller';
import { InternsService } from './interns.service';
import { EnquiryEntity } from './enquiry/enquiry.entity';
import { Intern } from './internsdetails/intern.entity';
import { CountryEntity } from 'src/country/country.entity/country.entity';
import { CoursesEntity } from 'src/courses/courses.entity/courses.entity';
import { CountryService } from 'src/country/country.service';
import { CountryController } from 'src/country/country.controller';

@Module({
  imports: [
    TypeOrmModule.forFeature([Familys,EnquiryEntity,Intern,CountryEntity,CoursesEntity]), // Register the EnquiryEntity
  ],
  controllers: [InternsController,CountryController], // Register the controller
  providers: [InternsService,CountryService], // Register the service
  exports: [InternsService], // Export service if needed in other modules
})
export class InternsModule {}
