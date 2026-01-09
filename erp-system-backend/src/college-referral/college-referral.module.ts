// // import { CollegeReferral } from 'src/college-referral/college-referral.entity';
// import { Module } from '@nestjs/common';
// import { CollegeReferralController } from './college-referral.controller';
// import { CollegeReferralService } from './college-referral.service';
// import { TypeOrmModule } from '@nestjs/typeorm';
// import { CollegeReferralEntity } from 'src/college-referral/college-referral.entity/college-referral.entity';


// @Module({
//   imports: [TypeOrmModule.forFeature([CollegeReferralEntity])],
//   controllers: [CollegeReferralController],
//   providers: [CollegeReferralService],
// })
// export class CollegeReferralModule {}


import { Module } from '@nestjs/common';
import { CollegeReferralController } from './college-referral.controller';
import { CollegeReferralService } from './college-referral.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CollegeReferralEntity } from 'src/college-referral/college-referral.entity/college-referral.entity';
import { CollegeEntity } from 'src/college/college.entity/college.entity';

@Module({
  imports: [TypeOrmModule.forFeature([CollegeReferralEntity, CollegeEntity])],
  controllers: [CollegeReferralController],
  providers: [CollegeReferralService],
})
export class CollegeReferralModule {}
