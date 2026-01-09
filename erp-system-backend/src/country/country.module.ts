import { Module } from '@nestjs/common';
import { CountryController } from './country.controller';
import { CountryService } from './country.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { DatabaseModule } from 'src/database/database.module';
import { CountryEntity } from './country.entity/country.entity';

@Module({
  imports: [
      TypeOrmModule.forFeature([
        CountryEntity
      ]),
      DatabaseModule],
  controllers: [CountryController],
  providers: [CountryService],
})
export class CountryModule {}
