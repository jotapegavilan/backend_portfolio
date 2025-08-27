import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from 'typeorm';
import { Profile } from '../profile/profile.entity';

@Entity({ name: 'skills' })
export class Skills {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => Profile, profile => profile.skills, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'profile_id' })
  profile: Profile;

  @Column()
  category: string; // Ej: lenguajes, bases de datos, cloud, herramientas

  @Column()
  skill: string;
}
