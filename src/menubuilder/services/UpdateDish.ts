import {Dish} from "../entities/Dish";
import {IDishRepository} from "../interfaces/IDishRepository";
import {IDishRequest, toDishData} from "./DishRequest";
import {GetDish} from "./GetDish";

/**
 * Replaces name, category, ingredients and recipe of an existing dish.
 */
export class UpdateDish {

    constructor(private getDish: GetDish, private dishRepository: IDishRepository) {}

    public async execute(dishId: number, request: IDishRequest): Promise<Dish>
    {
        const data = toDishData(request);
        await this.getDish.execute(dishId);
        await this.dishRepository.update(dishId, data);
        return new Dish(dishId, data.name, data.category, data.ingredients, data.recipe);
    }
}
