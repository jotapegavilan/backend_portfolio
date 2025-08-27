import { Controller, Get, Param } from '@nestjs/common';
import { CertificationsService } from './certifications.service';

@Controller('certifications')
export class CertificationsController {
  constructor(private readonly certificationsService: CertificationsService) {}

  @Get()
  findAll() {
    return this.certificationsService.findAll();
  }

  @Get('profile/:profileId')
  findByProfile(@Param('profileId') profileId: number) {
    return this.certificationsService.findByProfile(profileId);
  }
}
