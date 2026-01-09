import { Module } from '@nestjs/common';
import { TalukaController } from './taluka.controller';
import { TalukaService } from './taluka.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { DistrictModule } from 'src/district/district.module';
import { DatabaseModule } from 'src/database/database.module';
import { TalukaEntity } from './taluka.entity/taluka.entity';
import { DistrictEntity } from 'src/district/district.entity/district.entity';

@Module({
  imports: [
        TypeOrmModule.forFeature([
          TalukaEntity,
          DistrictEntity
        ]),
        DistrictModule,
        DatabaseModule],
  controllers: [TalukaController],
  providers: [TalukaService],
})
export class TalukaModule {}
