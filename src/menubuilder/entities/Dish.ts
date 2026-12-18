import {Ingredient} from "./Ingredient";

export class Dish
{
    private readonly id: number;
    private readonly name: string;
    private readonly category: string;
    private readonly ingredients: Ingredient[];

    constructor(id: number, name: string, category: string, ingredients: Ingredient[] = []) {
        this.id = id;
        this.name = name;
        this.category = category;
        this.ingredients = ingredients;
    }

    public getId(): number {
        return this.id;
    }

    public getName(): string {
        return this.name;
    }

    public getCategory(): string {
        return this.category;
    }

    public getIngredients(): Ingredient[] {
        return this.ingredients;
    }
}
