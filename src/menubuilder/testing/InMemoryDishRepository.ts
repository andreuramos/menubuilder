import {Dish} from "../entities/Dish";
import {Ingredient} from "../entities/Ingredient";
import {IDishRepository} from "../interfaces/IDishRepository";

/**
 * Test double: deterministic (returns the first matching dish instead of a random one).
 */
export class InMemoryDishRepository implements IDishRepository
{
    constructor(public dishes: Dish[] = []) {}

    public async getById(id: number): Promise<Dish> {
        return this.dishes.find((dish) => dish.getId() === id) || null;
    }

    public async getRandomByCategory(category: string, excludeIds: number[] = []): Promise<Dish> {
        return this.dishes.find((dish) =>
            dish.getCategory() === category && excludeIds.indexOf(dish.getId()) === -1,
        ) || null;
    }

    public async add(name: string, category: string, ingredients: Ingredient[]): Promise<Dish> {
        const dish = new Dish(this.dishes.length + 1, name, category, ingredients);
        this.dishes.push(dish);
        return dish;
    }

    public async setIngredients(dishId: number, ingredients: Ingredient[]): Promise<void> {
        this.dishes = this.dishes.map((dish) => dish.getId() !== dishId
            ? dish
            : new Dish(dish.getId(), dish.getName(), dish.getCategory(), ingredients),
        );
    }

    public async getAll(): Promise<Dish[]> {
        return this.dishes;
    }
}
