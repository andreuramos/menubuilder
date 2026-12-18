import {Category} from "../entities/Category";
import {Dish} from "../entities/Dish";
import {Ingredient} from "../entities/Ingredient";
import {ValidationError} from "../errors";
import {IDishRepository} from "../interfaces/IDishRepository";

export class CreateDish {

    constructor(private dishRepository: IDishRepository) {}

    public async execute(name: string, category: Category, ingredients: Ingredient[] = []): Promise<Dish>
    {
        if (typeof name !== "string" || name.trim() === "") {
            throw new ValidationError("dish name is required");
        }
        return this.dishRepository.add(name.trim(), category.getName(), ingredients);
    }
}
