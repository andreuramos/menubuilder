import {Category} from "../entities/Category";
import {Dish} from "../entities/Dish";
import {Ingredient} from "../entities/Ingredient";
import {ValidationError} from "../errors";
import {IDishRepository} from "../interfaces/IDishRepository";

export interface ICreateDishRequest {
    name: string;
    category: Category;
    ingredients?: Ingredient[];
    recipe?: string;
}

export class CreateDish {

    constructor(private dishRepository: IDishRepository) {}

    public async execute(request: ICreateDishRequest): Promise<Dish>
    {
        if (typeof request.name !== "string" || request.name.trim() === "") {
            throw new ValidationError("dish name is required");
        }
        if (request.recipe !== undefined && typeof request.recipe !== "string") {
            throw new ValidationError("recipe must be text");
        }
        return this.dishRepository.add({
            name: request.name.trim(),
            category: request.category.getName(),
            ingredients: request.ingredients || [],
            recipe: (request.recipe || "").trim(),
        });
    }
}
