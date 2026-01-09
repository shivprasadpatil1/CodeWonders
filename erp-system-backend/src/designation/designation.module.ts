import { Module } from '@nestjs/common';
import { DesignationService } from './designation.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { DesignationEntity } from './designation.entity/designation.entity';
import { DatabaseModule } from 'src/database/database.module';
import { DesignationController } from './designation.controller';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      DesignationEntity
    ]),
    DatabaseModule
  ],
  controllers:[DesignationController],
  providers: [DesignationService]
})
export class DesignationModule {}
