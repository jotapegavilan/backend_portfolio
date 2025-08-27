import { Controller, Get, Post, Patch, Delete, Param, Body, Query, ParseIntPipe } from '@nestjs/common';
import { ProjectService } from './project.service';
import { CreateProjectDto, UpdateProjectDto, ListProjectsQuery } from './projects.dto';

@Controller('projects')
export class ProjectsController {
  constructor(private readonly projects: ProjectService) {}

  @Get()
  async findAll(@Query() query: ListProjectsQuery) {
    const page = query.page ?? 1;
    const limit = query.limit ?? 20;
    return this.projects.findAll({ ...query, page, limit });
  }

  @Get('slug/:slug')
  async findBySlug(@Param('slug') slug: string) {
    return this.projects.findBySlug(slug);
  }

  @Get(':id')
  async findOne(@Param('id', ParseIntPipe) id: number) {
    return this.projects.findOne(id);
  }

  @Post()
  async create(@Body() dto: CreateProjectDto) {
    return this.projects.create(dto);
  }

  @Patch(':id')
  async update(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdateProjectDto) {
    return this.projects.update(id, dto);
  }

  @Delete(':id')
  async remove(@Param('id', ParseIntPipe) id: number) {
    return this.projects.remove(id);
  }
}
