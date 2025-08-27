import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Certifications } from './certifications.entity';

@Injectable()
export class CertificationsService {
  constructor(
    @InjectRepository(Certifications)
    private certificationsRepository: Repository<Certifications>,
  ) {}

  findAll(): Promise<Certifications[]> {
    return this.certificationsRepository.find({ relations: ['profile'] });
  }

  findByProfile(profileId: number): Promise<Certifications[]> {
    return this.certificationsRepository.find({ where: { profile: { id: profileId } } });
  }
}
