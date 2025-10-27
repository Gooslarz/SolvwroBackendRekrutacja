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

  @Column('int', { array: true })
  ingredients: [ingredient_id: number, amount: number];
}
