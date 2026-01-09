
import { Injectable, InternalServerErrorException, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { CollegeReferralEntity } from 'src/college-referral/college-referral.entity/college-referral.entity';
import { Repository } from 'typeorm';

@Injectable()
export class CollegeReferralService {
  constructor(
    @InjectRepository(CollegeReferralEntity)
    private readonly collegeReferralRepository: Repository<CollegeReferralEntity>,
  ) {}

  // Create a new college referral
  async create(collegeReferral: CollegeReferralEntity): Promise<CollegeReferralEntity> {
    try {
      console.log('Received referral data:', collegeReferral);
      return await this.collegeReferralRepository.save(collegeReferral);
    } catch (error) {
      console.error('Error saving referral:', error);
      throw new InternalServerErrorException('Internal server error');
    }
  }

  // Get all college referrals
  async getCollegeReferrals(): Promise<CollegeReferralEntity[]> {
    const collegeReferrals = await this.collegeReferralRepository.find({ relations: ['college'] });
    return collegeReferrals;
  }

  // Get a college referral by ID
  async getCollegeReferralById(id: number): Promise<CollegeReferralEntity> {
    const collegeReferral = await this.collegeReferralRepository.findOne({ where: { collegereferencepersonid: id }, relations: ['college'] });
    if (!collegeReferral) {
      throw new Error(`College referral with ID ${id} not found`);
    }
    return collegeReferral;
  }

  // Update a college referral by ID
  async update(id: number, collegeReferral: CollegeReferralEntity): Promise<CollegeReferralEntity> {
    const existingCollegeReferral = await this.collegeReferralRepository.findOneBy({ collegereferencepersonid: id });
    
    if (!existingCollegeReferral) {
      throw new NotFoundException(`College referral with ID ${id} not found`);
    }
  
    // Update fields (this will replace the values in the existing record)
    Object.assign(existingCollegeReferral, collegeReferral);
  
    try {
      // Save and return the updated record
      return await this.collegeReferralRepository.save(existingCollegeReferral);
    } catch (error) {
      throw new Error(`Error updating college referral: ${error.message}`);
    }
  }
  // Get referrals by college name
  async getReferralByCollegeName(collegename: string): Promise<CollegeReferralEntity[]> {
    const referrals = await this.collegeReferralRepository.find({
      where: { collegereferencepersoncollegename: collegename },
      relations: ['college'],
    });

    if (!referrals || referrals.length === 0) {
      throw new Error(`No referrals found for college name ${collegename}`);
    }

    return referrals;
  }

  async checkUserExists(field: string, value: string): Promise<boolean> {
    let columnName;
    // Map query parameter names to entity column names
    switch (field) {
      case 'email':
        columnName = 'collegereferencepersonemail';
        break;
      case 'phone':
        columnName = 'collegereferencepersonmobileno';
        break;
      case 'altPhone':
        columnName = 'collegereferencepersonalternatemobileno';
        break;
      default:
        throw new Error(`Unknown field: ${field}`);
    }
    // Check if the record exists, return true or false
    const result = await this.collegeReferralRepository.findOne({ where: { [columnName]: value } });
    return !!result;  // Return true if record exists, false if not
  }
}
