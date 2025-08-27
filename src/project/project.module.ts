// src/project/project.module.ts
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Project } from './project.entity';
import { ProjectTech } from '../project-tech/project-tech.entity';
import { ProjectService } from './project.service';
import { ProjectsController } from './project.controller';

@Module({
  imports: [TypeOrmModule.forFeature([Project, ProjectTech])],
  controllers: [ProjectsController],
  providers: [ProjectService],
  exports: [ProjectService],
})
export class ProjectModule {}
