import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from 'typeorm';
import { Profile } from '../profile/profile.entity';

@Entity({ name: 'certifications' })
export class Certifications {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => Profile, profile => profile.certifications, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'profile_id' })
  profile: Profile;

  @Column()
  certification: string;

  @Column({ name: 'year_obtained', nullable: true })
  yearObtained?: string;
}
