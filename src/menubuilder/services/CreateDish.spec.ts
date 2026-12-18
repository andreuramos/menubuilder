import {Category} from "../entities/Category";
import {Ingredient} from "../entities/Ingredient";
import {InMemoryDishRepository} from "../testing/InMemoryDishRepository";
import {CreateDish} from "./CreateDish";

describe("Create Dish", () => {
    it("stores the dish name, category, ingredients and recipe", async () => {
        const repository = new InMemoryDishRepository();
        const rice = new Ingredient("arroz", 300, "g");

        const dish = await new CreateDish(repository).execute({
            name: " Paella ",
            category: new Category("especial"),
            ingredients: [rice],
            recipe: "Sofreír, añadir el arroz y el caldo.\n",
        });

        expect(dish.getName()).toBe("Paella");
        expect(dish.getCategory()).toBe("especial");
        expect(dish.getIngredients()).toEqual([rice]);
        expect(dish.getRecipe()).toBe("Sofreír, añadir el arroz y el caldo.");
        expect(repository.dishes).toEqual([dish]);
    });

    it("defaults to no ingredients and an empty recipe", async () => {
        const dish = await new CreateDish(new InMemoryDishRepository()).execute({
            name: "Pisto",
            category: new Category("verdura"),
        });

        expect(dish.getIngredients()).toEqual([]);
        expect(dish.getRecipe()).toBe("");
    });

    it("rejects empty names", async () => {
        await expect(new CreateDish(new InMemoryDishRepository()).execute({
            name: "  ",
            category: new Category("carne"),
        })).rejects.toThrow("dish name is required");
    });

    it("rejects non text recipes", async () => {
        await expect(new CreateDish(new InMemoryDishRepository()).execute({
            name: "Pisto",
            category: new Category("verdura"),
            recipe: 42 as any,
        })).rejects.toThrow("recipe must be text");
    });
});
