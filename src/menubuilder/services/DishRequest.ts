import {Category} from "../entities/Category";
import {Ingredient} from "../entities/Ingredient";
import {ValidationError} from "../errors";
import {IDishData} from "../interfaces/IDishRepository";

export interface IDishRequest {
    name: string;
    category: Category;
    ingredients?: Ingredient[];
    recipe?: string;
}

/**
 * Validates and normalizes the data of a dish being created or edited.
 */
export function toDishData(request: IDishRequest): IDishData {
    if (typeof request.name !== "string" || request.name.trim() === "") {
        throw new ValidationError("dish name is required");
    }
    if (request.recipe !== undefined && request.recipe !== null && typeof request.recipe !== "string") {
        throw new ValidationError("recipe must be text");
    }
    return {
        name: request.name.trim(),
        category: request.category.getName(),
        ingredients: request.ingredients || [],
        recipe: (request.recipe || "").trim(),
    };
}
