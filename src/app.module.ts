import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Profile } from './profile/profile.entity';
import { ProfileModule } from './profile/profile.module';
import { EducationModule } from './education/education.module';
import { CertificationsModule } from './certifications/certifications.module';
import { SkillsModule } from './skills/skills.module';
import { ExperienceModule } from './experience/experience.module';
import { ContactModule } from './contact/contact.module';
import { ProjectModule } from './project/project.module';
import { ProjectTechModule } from './project-tech/project-tech.module';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: 'localhost',
      port: 5432,
      username: 'escritorio',
      password: 'escritorio',
      database: 'portfolio',
      entities: [__dirname + '/**/*.entity{.ts,.js}'],
      synchronize: true, // usar solo en desarrollo
    }),
    ProfileModule,
    EducationModule,
    CertificationsModule,
    SkillsModule,
    ExperienceModule,
    ContactModule,
    ProjectModule,
    ProjectTechModule,
  ],
})
export class AppModule {}
