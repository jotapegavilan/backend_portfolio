import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, ILike, SelectQueryBuilder } from 'typeorm';
import { Project } from './project.entity';
import { ProjectTech } from '../project-tech/project-tech.entity';
import { CreateProjectDto, UpdateProjectDto, ListProjectsQuery } from './projects.dto';

export interface FindAllParams extends ListProjectsQuery {
    page: number;
    limit: number;
}

@Injectable()
export class ProjectService {
    constructor(
        @InjectRepository(Project) private readonly projectRepo: Repository<Project>,
        @InjectRepository(ProjectTech) private readonly techRepo: Repository<ProjectTech>,
    ) { }

    // GET /projects
    async findAll(params: FindAllParams) {
        const { page = 1, limit = 20, profile_id, featured, search, tech, slug } = params;

        const qb = this.projectRepo
            .createQueryBuilder('p')
            .leftJoinAndSelect('p.techs', 't')
            .orderBy('p.sortOrder', 'DESC')
            .addOrderBy('p.createdAt', 'DESC');


        if (profile_id) qb.andWhere('p.profile_id = :profile_id', { profile_id });
        if (typeof featured === 'boolean') qb.andWhere('p.featured = :featured', { featured });
        if (slug) qb.andWhere('p.slug = :slug', { slug });
        if (search) {
            qb.andWhere(
                '(p.title ILIKE :q OR p.description ILIKE :q OR p.slug ILIKE :q)',
                { q: `%${search}%` },
            );
        }
        if (tech) {
            // filtra por nombre de tecnología
            qb.andWhere('t.name ILIKE :tech', { tech: `%${tech}%` });
        }

        const [items, total] = await qb
            .skip((page - 1) * limit)
            .take(limit)
            .getManyAndCount();

        return {
            total,
            page,
            limit,
            items,
        };
    }

    // GET /projects/:id
    async findOne(id: number) {
        const project = await this.projectRepo.findOne({
            where: { id },
            relations: ['techs'],
        });
        if (!project) throw new NotFoundException('Project not found');
        return project;
    }

    // GET /projects/slug/:slug
    async findBySlug(slug: string) {
        const project = await this.projectRepo.findOne({
            where: { slug },
            relations: ['techs'],
        });
        if (!project) throw new NotFoundException('Project not found');
        return project;
    }

    // POST /projects
    async create(dto: CreateProjectDto) {
        // Construimos la entidad con techs (cascade en Project.techs = true)
        const project = this.projectRepo.create({
            profile: { id: dto.profile_id } as any,
            title: dto.title,
            slug: dto.slug,
            description: dto.description,
            imageUrl: dto.image_url,
            repoUrl: dto.repo_url,
            previewUrl: dto.preview_url,
            sortOrder: dto.sort_order ?? 0,
            featured: dto.featured ?? false,
            techs: (dto.techs ?? []).map(t => this.techRepo.create({ name: t.name, kind: t.kind })),
        });

        return await this.projectRepo.save(project);
    }

    // PATCH /projects/:id
    async update(id: number, dto: UpdateProjectDto) {
        const project = await this.projectRepo.findOne({
            where: { id },
            relations: ['techs'],
        });
        if (!project) throw new NotFoundException('Project not found');

        // Campos simples
        if (dto.profile_id) project.profile = { id: dto.profile_id } as any;
        if (dto.title !== undefined) project.title = dto.title;
        if (dto.slug !== undefined) project.slug = dto.slug;
        if (dto.description !== undefined) project.description = dto.description;
        if (dto.image_url !== undefined) project.imageUrl = dto.image_url;
        if (dto.repo_url !== undefined) project.repoUrl = dto.repo_url;
        if (dto.preview_url !== undefined) project.previewUrl = dto.preview_url;
        if (dto.sort_order !== undefined) project.sortOrder = dto.sort_order;
        if (dto.featured !== undefined) project.featured = dto.featured;

        // Reemplazo de techs si vienen en el DTO
        if (dto.techs) {
            // borrar techs actuales (más seguro que confiar en cascade remove)
            await this.techRepo.delete({ project: { id } as any });

            project.techs = dto.techs.map(t => this.techRepo.create({ name: t.name, kind: t.kind }));
        }

        return await this.projectRepo.save(project);
    }

    // DELETE /projects/:id
    async remove(id: number) {
        const project = await this.projectRepo.findOne({ where: { id } });
        if (!project) throw new NotFoundException('Project not found');
        await this.projectRepo.remove(project); // techs se eliminan por onDelete: 'CASCADE'
        return { deleted: true };
    }
}
