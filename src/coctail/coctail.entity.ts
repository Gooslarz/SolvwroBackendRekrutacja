import {Entity, Column, PrimaryGeneratedColumn} from "typeorm";

@Entity()
export class Coctail {
    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    name: string;

    @Column()
    cathegory: string;

    @Column()
    instructions: string;

    @Column()
    ingredients: [number, Ingredient()]

}