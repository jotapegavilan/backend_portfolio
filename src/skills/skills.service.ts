import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Skills } from './skills.entity';

@Injectable()
export class SkillsService {
  constructor(
    @InjectRepository(Skills)
    private skillsRepository: Repository<Skills>,
  ) {}

  findAll(): Promise<Skills[]> {
    return this.skillsRepository.find({ relations: ['profile'] });
  }

  findByProfile(profileId: number): Promise<Skills[]> {
    return this.skillsRepository.find({ where: { profile: { id: profileId } } });
  }
}
