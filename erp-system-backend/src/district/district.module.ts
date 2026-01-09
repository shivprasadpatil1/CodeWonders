import { Module } from '@nestjs/common';
import { DistrictController } from './district.controller';
import { DistrictService } from './district.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { StateModule } from 'src/state/state.module';
import { DatabaseModule } from 'src/database/database.module';
import { StateEntity } from 'src/state/state.entity/state.entity';
import { DistrictEntity } from './district.entity/district.entity';

@Module({
   imports: [
        TypeOrmModule.forFeature([
          StateEntity,
          DistrictEntity
        ]),
        StateModule,
        DatabaseModule],
  controllers: [DistrictController],
  providers: [DistrictService],
})
export class DistrictModule {}
