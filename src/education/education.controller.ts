import { Controller, Get, Param } from '@nestjs/common';
import { EducationService } from './education.service';

@Controller('education')
export class EducationController {
  constructor(private readonly educationService: EducationService) {}

  @Get()
  findAll() {
    return this.educationService.findAll();
  }

  @Get('profile/:profileId')
  findByProfile(@Param('profileId') profileId: number) {
    return this.educationService.findByProfile(profileId);
  }
}
