import {Column, Entity, PrimaryGeneratedColumn} from "typeorm";

@Entity({name: "dish_ingredients"})
export class DishIngredients
{
    @PrimaryGeneratedColumn()
    public id: number;

    @Column("integer")
    public dishid: number;

    @Column("varchar", {length: 100})
    public name: string;

    // postgres numeric is returned as string to avoid precision loss
    @Column("numeric", {precision: 10, scale: 2})
    public quantity: string;

    @Column("varchar", {length: 20})
    public unit: string;
}
