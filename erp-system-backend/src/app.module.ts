import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { DatabaseModule } from './database/database.module';
import { DatabaseService } from './database/database.service';
import { AdminEntity } from './admin/admin.entity/admin.entity';
import { CollegeEntity } from './college/college.entity/college.entity';
import { CollegepersonEntity } from './college/collegeperson.entity/collegeperson.entity';
import { CollegecourseEntity } from './college/collegecourse.entity/collegecourse.entity';
import { VillagecityEntity } from './villagecity/villagecity.entity/villagecity.entity';
import { AdminInitService } from './admin-init/admin-init.service';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AdminService } from './admin/admin.service';
import { AdminModule } from './admin/admin.module';
import { AuthModule } from './auth/auth.module';
import { CollegeModule } from './college/college.module';
import { CountryModule } from './country/country.module';
import { StateModule } from './state/state.module';
import { DistrictModule } from './district/district.module';
import { TalukaModule } from './taluka/taluka.module';
import { VillagecityModule } from './villagecity/villagecity.module';
import { MenuModule } from './menu/menu.module';

import { CountryEntity } from './country/country.entity/country.entity';
import { StateEntity } from './state/state.entity/state.entity';
import { DistrictEntity } from './district/district.entity/district.entity';
import { TalukaEntity } from './taluka/taluka.entity/taluka.entity';
import { MenuEntity } from './menu/menu.entity/menu.entity';
import { SubmenuEntity } from './menu/submenu.entity/submenu.entity';
import { DesignationController } from './designation/designation.controller';
import { DesignationModule } from './designation/designation.module';
import { DesignationEntity } from './designation/designation.entity/designation.entity';
import { UniversityService } from './university/university.service';
import { UniversityModule } from './university/university.module';
import { UniversityEntity } from './university/university.entity/university.entity';
import { CoursesController } from './courses/courses.controller';
import { CoursesModule } from './courses/courses.module';
import { CoursesEntity } from './courses/courses.entity/courses.entity';
import { CollegeReferralModule } from './college-referral/college-referral.module';
import { CollegeReferralEntity } from './college-referral/college-referral.entity/college-referral.entity';
import { Category } from './trainingcategory/category.entity/category.entity';
import { TrainingPathModule } from './trainingpath/trainingpath.module';
import { CategoryModule } from './trainingcategory/category.module';
import { Intern } from './enquiry/internsdetails/intern.entity';
import { EnquiryEntity } from './enquiry/enquiry/enquiry.entity';
import { Familys } from './enquiry/family/family.entity';
import { InternsModule } from './enquiry/interns.module';
import { CategoryController } from './trainingcategory/category.controller';
import { ServeStaticModule } from '@nestjs/serve-static';
import { join } from 'path';
import { TrainingPath } from './trainingpath/trainingpath/trainingPath.entity';
@Module({
  imports: [
    DatabaseModule, // Import the DatabaseModule to use DatabaseService
    AdminModule,
    AuthModule,
    CollegeModule,
    CountryModule,
    StateModule,
    DistrictModule,
    TalukaModule,
    VillagecityModule,
    MenuModule,
    DesignationModule,
    UniversityModule,
    TypeOrmModule.forRootAsync({
      imports: [DatabaseModule], // Inject DatabaseModule for DatabaseService
      inject: [DatabaseService], // Inject DatabaseService into the factory
      useFactory: async (databaseService: DatabaseService) => {
        const dbName = process.env.DB_NAME || 'codewonders_erp_system';
        // Ensure the database exists
        await databaseService.createDatabase(dbName);
        await databaseService.closeConnection();
        return {
          type: 'postgres',
          host: process.env.DB_HOST || 'localhost',
          port: 5432,
          username: process.env.DB_USER || 'postgres',
          password: process.env.DB_PASSWORD || 'sanvik',
          database: dbName,
          entities: [
            AdminEntity,
            CountryEntity,
            StateEntity,
            DistrictEntity,
            TalukaEntity,
            CollegeEntity,
            CollegepersonEntity,
            CollegecourseEntity,
            VillagecityEntity,
            MenuEntity,
            SubmenuEntity,
            DesignationEntity,
            UniversityEntity,
            CoursesEntity,
            CollegeReferralEntity,
            TrainingPath,
            Category,
            Intern,
            EnquiryEntity,
            Familys,
          ],
          synchronize: true, // Automatically create/update tables
          logging: true, // Log SQL queries during development
        };
      },
    }),
    CoursesModule,
    CollegeReferralModule,
    TrainingPathModule,
    CategoryModule,
    InternsModule,
    ServeStaticModule.forRoot({
      rootPath: join(__dirname, '..', 'build'), // This is where your React app's build folder is located
    }),
  ],
  controllers: [AppController, CoursesController],
  providers: [
    AppService,
    AdminInitService,
    DatabaseService,
    AdminService,
    UniversityService,
  ],
})
export class AppModule {
  constructor(
    private readonly databaseService: DatabaseService,
    private readonly adminInitService: AdminInitService,
  ) {}

  async onModuleInit() {
    try {
      await this.adminInitService.initializeAdmin();
      console.log(' initialized initializeAdmin successfully.');
    } catch (error) {
      console.error('Error during  initialization:', error.message);
      throw error;
    }
  }
}

// import { Module } from '@nestjs/common';
// import { TypeOrmModule } from '@nestjs/typeorm';
// import { DatabaseModule } from './database/database.module';
// import { DatabaseService } from './database/database.service';
// import { AdminEntity } from './admin/admin.entity/admin.entity';
// import { CollegeEntity } from './college/college.entity/college.entity';
// import { CollegepersonEntity } from './college/collegeperson.entity/collegeperson.entity';
// import { CollegecourseEntity } from './college/collegecourse.entity/collegecourse.entity';
// import { VillagecityEntity } from './villagecity/villagecity.entity/villagecity.entity';
// import { AdminInitService } from './admin-init/admin-init.service';
// import { AppController } from './app.controller';
// import { AppService } from './app.service';
// import { AdminService } from './admin/admin.service';
// import { AdminModule } from './admin/admin.module';
// import { AuthModule } from './auth/auth.module';
// import { CollegeModule } from './college/college.module';
// import { CountryModule } from './country/country.module';
// import { StateModule } from './state/state.module';
// import { DistrictModule } from './district/district.module';
// import { TalukaModule } from './taluka/taluka.module';
// import { VillagecityModule } from './villagecity/villagecity.module';
// import { MenuModule } from './menu/menu.module';

// import { CountryEntity } from './country/country.entity/country.entity';
// import { StateEntity } from './state/state.entity/state.entity';
// import { DistrictEntity } from './district/district.entity/district.entity';
// import { TalukaEntity } from './taluka/taluka.entity/taluka.entity';
// import { MenuEntity } from './menu/menu.entity/menu.entity';
// import { SubmenuEntity } from './menu/submenu.entity/submenu.entity';
// import { DesignationController } from './designation/designation.controller';
// import { DesignationModule } from './designation/designation.module';
// import { DesignationEntity } from './designation/designation.entity/designation.entity';
// import { UniversityService } from './university/university.service';
// import { UniversityModule } from './university/university.module';
// import { UniversityEntity } from './university/university.entity/university.entity';
// import { CoursesController } from './courses/courses.controller';
// import { CoursesModule } from './courses/courses.module';
// import { CoursesEntity } from './courses/courses.entity/courses.entity';
// import { CollegeReferralModule } from './college-referral/college-referral.module';
// import { CollegeReferralEntity } from './college-referral/college-referral.entity/college-referral.entity';
// import { Category } from './trainingcategory/category.entity/category.entity';
// import { TrainingPathModule } from './trainingpath/trainingpath.module';
// import { CategoryModule } from './trainingcategory/category.module';
// import { Intern } from './enquiry/internsdetails/intern.entity';
// import { EnquiryEntity } from './enquiry/enquiry/enquiry.entity';
// import { Familys } from './enquiry/family/family.entity';
// import { InternsModule } from './enquiry/interns.module';
// import { CategoryController } from './trainingcategory/category.controller';
// import { ServeStaticModule } from '@nestjs/serve-static';
// import { join } from 'path';
// import { TrainingPath } from './trainingpath/trainingpath/trainingPath.entity';

// @Module({
//   imports: [
//     DatabaseModule, // Import the DatabaseModule to use DatabaseService
//     AdminModule,
//     AuthModule,
//     CollegeModule,
//     CountryModule,
//     StateModule,
//     DistrictModule,
//     TalukaModule,
//     VillagecityModule,
//     MenuModule,
//     DesignationModule,
//     UniversityModule,
//     TypeOrmModule.forRootAsync({
//       imports: [DatabaseModule], // Inject DatabaseModule for DatabaseService
//       inject: [DatabaseService], // Inject DatabaseService into the factory
//       useFactory: async (databaseService: DatabaseService) => {
//         const dbName = process.env.DB_NAME || 'codewonders_erp_system';
//         // Ensure the database exists
//         await databaseService.createDatabaseIfNotExists();
//         await databaseService.closeConnection();
//         return {
//           type: 'mysql', // Changed from 'postgres' to 'mysql'
//           host: process.env.DB_HOST || 'localhost',
//           port: 3306, // Default MySQL port
//           username: process.env.DB_USER || 'root', // Update the username if necessary
//           password: process.env.DB_PASSWORD || '@saniya17041102', // Update the password if necessary
//           database: dbName,
//           entities: [
//             AdminEntity,
//             CountryEntity,
//             StateEntity,
//             DistrictEntity,
//             TalukaEntity,
//             CollegeEntity,
//             CollegepersonEntity,
//             CollegecourseEntity,
//             VillagecityEntity,
//             MenuEntity,
//             SubmenuEntity,
//             DesignationEntity,
//             UniversityEntity,
//             CoursesEntity,
//             CollegeReferralEntity,
//             TrainingPath,
//             Category,
//             Intern,
//             EnquiryEntity,
//             Familys,
//           ],
//           synchronize: true, // Automatically create/update tables
//           logging: true, // Log SQL queries during development
//         };
//       },
//     }),
//     CoursesModule,
//     CollegeReferralModule,
//     TrainingPathModule,
//     CategoryModule,
//     InternsModule,
//     ServeStaticModule.forRoot({
//       rootPath: join(__dirname, '..', 'build'), // This is where your React app's build folder is located
//     }),
//   ],
//   controllers: [AppController, CoursesController],
//   providers: [
//     AppService,
//     AdminInitService,
//     DatabaseService,
//     AdminService,
//     UniversityService,
//   ],
// })
// export class AppModule {
//   constructor(
//     private readonly databaseService: DatabaseService,
//     private readonly adminInitService: AdminInitService,
//   ) {}

//   async onModuleInit() {
//     try {
//       await this.adminInitService.initializeAdmin();
//       console.log(' initialized initializeAdmin successfully.');
//     } catch (error) {
//       console.error('Error during initialization:', error.message);
//       throw error;
//     }
//   }
// }
