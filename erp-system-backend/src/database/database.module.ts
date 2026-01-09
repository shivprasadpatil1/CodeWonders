import { Module } from '@nestjs/common';
import { DatabaseService } from './database.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AdminEntity } from 'src/admin/admin.entity/admin.entity';

import { CollegeEntity } from 'src/college/college.entity/college.entity';
import { CollegepersonEntity } from 'src/college/collegeperson.entity/collegeperson.entity';
import { CollegecourseEntity } from 'src/college/collegecourse.entity/collegecourse.entity';
import { VillagecityEntity } from 'src/villagecity/villagecity.entity/villagecity.entity';
import { CountryEntity } from 'src/country/country.entity/country.entity';
import { StateEntity } from 'src/state/state.entity/state.entity';
import { DistrictEntity } from 'src/district/district.entity/district.entity';
import { TalukaEntity } from 'src/taluka/taluka.entity/taluka.entity';
import { MenuEntity } from 'src/menu/menu.entity/menu.entity';
import { SubmenuEntity } from 'src/menu/submenu.entity/submenu.entity';
import { DesignationEntity } from 'src/designation/designation.entity/designation.entity';
import { UniversityEntity } from 'src/university/university.entity/university.entity';
import { CoursesEntity } from 'src/courses/courses.entity/courses.entity';
import { CollegeReferralEntity } from 'src/college-referral/college-referral.entity/college-referral.entity';
import { Category } from 'src/trainingcategory/category.entity/category.entity';
import { Intern } from 'src/enquiry/internsdetails/intern.entity';
import { EnquiryEntity } from 'src/enquiry/enquiry/enquiry.entity';
import { Familys } from 'src/enquiry/family/family.entity';
import { TrainingPath } from 'src/trainingpath/trainingpath/trainingPath.entity';
@Module({
  imports: [
    TypeOrmModule.forRoot({ // config TypeormModule globally with the db connection
      type: 'postgres',
      host: process.env.DB_HOST || 'localhost',
      port: 5432,
      username: process.env.DB_USER || 'postgres',
      password: process.env.DB_PASSWORD || 'sanvik',
      database: process.env.DB_NAME || 'codewonders_erp_system',
      synchronize:true,  // auto create table
      entities: [AdminEntity,CountryEntity,StateEntity,DistrictEntity,TalukaEntity,CollegeEntity,CollegepersonEntity,CollegecourseEntity,MenuEntity,VillagecityEntity,SubmenuEntity,DesignationEntity,UniversityEntity,CoursesEntity,CollegeReferralEntity,TrainingPath,Category,Intern,EnquiryEntity,Familys],
}),
    TypeOrmModule.forFeature([AdminEntity,StateEntity,DistrictEntity,TalukaEntity,CollegeEntity,CollegepersonEntity,CollegecourseEntity,MenuEntity,VillagecityEntity,SubmenuEntity, DesignationEntity,UniversityEntity,CoursesEntity,CollegeReferralEntity,TrainingPath ,Category,Intern,EnquiryEntity,Familys]) , // Register the User entity to be available for injection in other module/
],
  providers: [DatabaseService],
  exports: [DatabaseService,TypeOrmModule],  // Export it for use in other modules
})
export class DatabaseModule {}