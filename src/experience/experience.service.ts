import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Experience } from './experience.entity';

@Injectable()
export class ExperienceService {
  constructor(
    @InjectRepository(Experience)
    private experienceRepository: Repository<Experience>,
  ) {}

  findAll(): Promise<Experience[]> {
    return this.experienceRepository.find({ relations: ['profile'] });
  }

  findByProfile(profileId: number): Promise<Experience[]> {
    return this.experienceRepository.find({ where: { profile: { id: profileId } } });
  }
}
