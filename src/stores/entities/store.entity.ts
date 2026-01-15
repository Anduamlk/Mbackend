// stores/entities/store.entity.ts
import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn } from 'typeorm';

@Entity('stores')
export class Store {
  @PrimaryGeneratedColumn('uuid')
  id!: string; // Added definite assignment assertion

  @Column()
  name!: string;

  @Column()
  type!: string;

  @Column()
  addressLine1!: string;

  @Column()
  city!: string;

  @Column()
  state!: string;

  @Column()
  country!: string;

  @Column('decimal', { precision: 10, scale: 2, default: 0 })
  totalCapacity!: number;

  @Column()
  storeHeadId!: string;

  @Column()
  contactPhone!: string;

  @Column({ nullable: true })
  contactEmail?: string;

  @Column({ default: true })
  isActive!: boolean;

  @CreateDateColumn()
  createdAt!: Date;

  @UpdateDateColumn()
  updatedAt!: Date;
}