import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Education } from './education.entity';

@Injectable()
export class EducationService {
  constructor(
    @InjectRepository(Education)
    private educationRepository: Repository<Education>,
  ) {}

  findAll(): Promise<Education[]> {
    return this.educationRepository.find({ relations: ['profile'] });
  }

  findByProfile(profileId: number): Promise<Education[]> {
    return this.educationRepository.find({ where: { profile: { id: profileId } } });
  }
}
