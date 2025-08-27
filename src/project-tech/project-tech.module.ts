import { Module } from '@nestjs/common';
import { ProjectTechService } from './project-tech.service';

@Module({
  providers: [ProjectTechService]
})
export class ProjectTechModule {}
