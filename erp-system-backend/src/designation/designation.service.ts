import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { DesignationEntity } from './designation.entity/designation.entity';
import { Repository } from 'typeorm';

@Injectable()
export class DesignationService {

    constructor(
        @InjectRepository(DesignationEntity)
        private readonly designationRepository: Repository<DesignationEntity>
    ){}

    // create a new designation
    async create(designation: DesignationEntity): Promise<DesignationEntity>{
        return this.designationRepository.save(designation)
    }

    // get all designations
    async getDesignations(): Promise<DesignationEntity[]> {
        return this.designationRepository.find();
    }

    // get designation by it's ID
    async getDesignationByID(id:number): Promise<DesignationEntity> {
        const designation = await this.designationRepository.findOneBy({id});
        if (!designation) {
            throw new Error(`Designation with ID ${id} not found`);
        }
        return designation
    }

    async update(id: number, designation: DesignationEntity): Promise<DesignationEntity> {
        const existingDesignation = await this.designationRepository.findOneBy({id});
        if(!existingDesignation) {
            throw new Error('Designation not found')
        }

        // update field
        existingDesignation.designationname = designation.designationname || existingDesignation.designationname;
        
        return this.designationRepository.save(existingDesignation);
    }

    
}
