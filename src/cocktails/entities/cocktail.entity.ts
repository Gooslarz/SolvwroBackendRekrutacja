import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity()
export class Cocktail {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @Column()
  category: string;

  @Column()
  instructions: string;

  @Column()
  ingredients: [number, number]; //ingredient id + amount
}
