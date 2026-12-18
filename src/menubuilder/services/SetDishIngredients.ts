import {Dish} from "../entities/Dish";
import {Ingredient} from "../entities/Ingredient";
import {IDishRepository} from "../interfaces/IDishRepository";
import {GetDish} from "./GetDish";

/**
 * Replaces the whole ingredient list of a dish.
 */
export class SetDishIngredients
{
    constructor(private getDish: GetDish, private dishRepository: IDishRepository) {}

    public async execute(dishId: number, ingredients: Ingredient[]): Promise<Dish>
    {
        const dish = await this.getDish.execute(dishId);
        await this.dishRepository.setIngredients(dish.getId(), ingredients);
        return new Dish(dish.getId(), dish.getName(), dish.getCategory(), ingredients, dish.getRecipe());
    }
}
