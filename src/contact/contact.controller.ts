import { Controller, Get, Param } from '@nestjs/common';
import { ContactService } from './contact.service';

@Controller('contact')
export class ContactController {
  constructor(private readonly contactService: ContactService) {}

  @Get()
  findAll() {
    return this.contactService.findAll();
  }

  @Get('profile/:profileId')
  findByProfile(@Param('profileId') profileId: number) {
    return this.contactService.findByProfile(profileId);
  }
}
