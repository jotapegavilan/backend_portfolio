import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import { Education } from '../education/education.entity';
import { Certifications } from '../certifications/certifications.entity';
import { Skills } from '../skills/skills.entity';
import { Experience } from '../experience/experience.entity';
import { Contact } from '../contact/contact.entity';
import { Project } from '../project/project.entity';

@Entity({ name: 'profile' })
export class Profile {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @Column({ nullable: true })
  phone?: string;

  @Column({ nullable: true })
  email?: string;

  @Column({ nullable: true })
  location?: string;

  @Column('text', { nullable: true })
  summary?: string;

  @OneToMany(() => Education, education => education.profile)
  education: Education[];

  @OneToMany(() => Certifications, cert => cert.profile)
  certifications: Certifications[];

  @OneToMany(() => Skills, skill => skill.profile)
  skills: Skills[];

  @OneToMany(() => Experience, exp => exp.profile)
  experience: Experience[];

  @OneToMany(() => Contact, contact => contact.profile)
  contact: Contact[];

  @OneToMany(() => Project, project => project.profile)
  projects: Project[];
}
