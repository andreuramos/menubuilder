import {Category} from "../entities/Category";
import {Ingredient} from "../entities/Ingredient";
import {InMemoryDishRepository} from "../testing/InMemoryDishRepository";
import {CreateDish} from "./CreateDish";

describe("Create Dish", () => {
    it("stores the dish name, category and ingredients", async () => {
        const repository = new InMemoryDishRepository();
        const rice = new Ingredient("arroz", 300, "g");

        const dish = await new CreateDish(repository).execute(" Paella ", new Category("especial"), [rice]);

        expect(dish.getName()).toBe("Paella");
        expect(dish.getCategory()).toBe("especial");
        expect(dish.getIngredients()).toEqual([rice]);
        expect(repository.dishes).toEqual([dish]);
    });

    it("rejects empty names", async () => {
        await expect(new CreateDish(new InMemoryDishRepository()).execute("  ", new Category("carne")))
            .rejects.toThrow("dish name is required");
    });
});
