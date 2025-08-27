import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Contact } from './contact.entity';

@Injectable()
export class ContactService {
  constructor(
    @InjectRepository(Contact)
    private contactRepository: Repository<Contact>,
  ) {}

  findAll(): Promise<Contact[]> {
    return this.contactRepository.find({ relations: ['profile'] });
  }

  findByProfile(profileId: number): Promise<Contact[]> {
    return this.contactRepository.find({ where: { profile: { id: profileId } } });
  }
}
