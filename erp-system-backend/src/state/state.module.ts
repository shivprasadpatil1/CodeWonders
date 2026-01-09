import { Module } from '@nestjs/common';
import { StateController } from './state.controller';
import { StateService } from './state.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { DatabaseModule } from 'src/database/database.module';
import { CountryModule } from 'src/country/country.module';
import { StateEntity } from './state.entity/state.entity';
import { CountryEntity } from 'src/country/country.entity/country.entity';

@Module({
  imports: [
      TypeOrmModule.forFeature([
        StateEntity,
        CountryEntity
      ]),
      CountryModule,
      DatabaseModule],
  controllers: [StateController],
  providers: [StateService],
})
export class StateModule {}
