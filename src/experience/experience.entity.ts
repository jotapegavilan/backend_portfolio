import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from 'typeorm';
import { Profile } from '../profile/profile.entity';

@Entity({ name: 'experience' })
export class Experience {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => Profile, profile => profile.experience, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'profile_id' })
  profile: Profile;

  @Column()
  position: string;

  @Column()
  company: string;

  @Column({ nullable: true })
  location?: string;

  @Column({ type: 'date', name: 'start_date', nullable: true })
  startDate?: Date;

  @Column({ type: 'date', name: 'end_date', nullable: true })
  endDate?: Date;

  @Column('text', { nullable: true })
  description?: string;
}
