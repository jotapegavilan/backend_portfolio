import {
  Entity, PrimaryGeneratedColumn, Column, ManyToOne, OneToMany,
  CreateDateColumn, UpdateDateColumn, Index, JoinColumn
} from 'typeorm';
import { Profile } from '../profile/profile.entity';
import { ProjectTech } from '../project-tech/project-tech.entity';

@Entity({ name: 'project' })
export class Project {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => Profile, profile => profile.projects, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'profile_id' })
  profile: Profile;

  @Column()
  title: string;

  @Index({ unique: true })
  @Column({ unique: true })
  slug: string;

  @Column('text')
  description: string;

  @Column({ name: 'image_url', nullable: true })
  imageUrl?: string;

  @Column({ name: 'repo_url', nullable: true })
  repoUrl?: string;

  @Column({ name: 'preview_url', nullable: true })
  previewUrl?: string;

  @OneToMany(() => ProjectTech, tech => tech.project, { cascade: true })
  techs: ProjectTech[];

  @Column({ name: 'sort_order', type: 'int', default: 0 })
  sortOrder: number;

  @Column({ default: false })
  featured: boolean;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt: Date;
}
