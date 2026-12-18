import {Dish} from "../entities/Dish";
import {Ingredient} from "../entities/Ingredient";

export interface IDishRepository
{
    getById(id: number): Promise<Dish>;
    getRandomByCategory(category: string, excludeIds?: number[]): Promise<Dish>;
    add(name: string, category: string, ingredients: Ingredient[]): Promise<Dish>;
    setIngredients(dishId: number, ingredients: Ingredient[]): Promise<void>;
    getAll(): Promise<Dish[]>;
}
