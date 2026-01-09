import { Module } from '@nestjs/common';
import { VillageCityService } from './villagecity.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { VillagecityEntity } from './villagecity.entity/villagecity.entity';
import { TalukaModule } from 'src/taluka/taluka.module';
import { DatabaseModule } from 'src/database/database.module';
import { VillageCityController } from './villagecity.controller';
import { TalukaEntity } from 'src/taluka/taluka.entity/taluka.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([VillagecityEntity, TalukaEntity]),
    TalukaModule,
    DatabaseModule,
  ],
  providers: [VillageCityService],
  controllers: [VillageCityController]
})
export class VillagecityModule {}
