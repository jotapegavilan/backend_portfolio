import { Controller, Get, Param } from '@nestjs/common';
import { SkillsService } from './skills.service';

@Controller('skills')
export class SkillsController {
  constructor(private readonly skillsService: SkillsService) {}

  @Get()
  findAll() {
    return this.skillsService.findAll();
  }

  @Get('profile/:profileId')
  findByProfile(@Param('profileId') profileId: number) {
    return this.skillsService.findByProfile(profileId);
  }
}
