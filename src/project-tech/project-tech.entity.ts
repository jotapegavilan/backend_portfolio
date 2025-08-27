import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from 'typeorm';
import { Project } from '../project/project.entity';

@Entity({ name: 'project_tech' })
export class ProjectTech {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => Project, project => project.techs, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'project_id' })
  project: Project;

  @Column()
  name: string;

  @Column({ nullable: true })
  kind?: string;
}
