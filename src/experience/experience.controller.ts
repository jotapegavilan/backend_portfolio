import { Controller, Get, Param } from '@nestjs/common';
import { ExperienceService } from './experience.service';

@Controller('experience')
export class ExperienceController {
  constructor(private readonly experienceService: ExperienceService) {}

  @Get()
  findAll() {
    return this.experienceService.findAll();
  }

  @Get('profile/:profileId')
  findByProfile(@Param('profileId') profileId: number) {
    return this.experienceService.findByProfile(profileId);
  }
}
