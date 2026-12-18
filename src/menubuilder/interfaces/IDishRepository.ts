import {Dish} from "../entities/Dish";
import {Ingredient} from "../entities/Ingredient";

export interface IDishData {
    name: string;
    category: string;
    ingredients: Ingredient[];
    recipe: string;
}

export interface IDishRepository
{
    getById(id: number): Promise<Dish>;
    getRandomByCategory(category: string, excludeIds?: number[]): Promise<Dish>;
    add(data: IDishData): Promise<Dish>;
    update(id: number, data: IDishData): Promise<void>;
    setIngredients(dishId: number, ingredients: Ingredient[]): Promise<void>;
    getAll(): Promise<Dish[]>;
}
