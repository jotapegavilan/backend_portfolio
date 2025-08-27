import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Certifications } from './certifications.entity';
import { CertificationsService } from './certifications.service';
import { CertificationsController } from './certifications.controller';

@Module({
  imports: [TypeOrmModule.forFeature([Certifications])],
  providers: [CertificationsService],
  controllers: [CertificationsController],
})
export class CertificationsModule {}
