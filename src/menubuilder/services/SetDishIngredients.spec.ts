import {Dish} from "../entities/Dish";
import {Ingredient} from "../entities/Ingredient";
import {InMemoryDishRepository} from "../testing/InMemoryDishRepository";
import {GetDish} from "./GetDish";
import {SetDishIngredients} from "./SetDishIngredients";

describe("Set Dish Ingredients", () => {
    const setup = () => {
        const repository = new InMemoryDishRepository([
            new Dish(1, "Tortilla", "especial", [new Ingredient("huevo", 4)]),
        ]);
        return {repository, service: new SetDishIngredients(new GetDish(repository), repository)};
    };

    it("replaces the dish ingredients", async () => {
        const {repository, service} = setup();
        const ingredients = [new Ingredient("huevo", 6), new Ingredient("patata", 500, "g")];

        const dish = await service.execute(1, ingredients);

        expect(dish.getIngredients()).toEqual(ingredients);
        expect((await repository.getById(1)).getIngredients()).toEqual(ingredients);
    });

    it("fails for unknown dishes", async () => {
        const {service} = setup();

        await expect(service.execute(99, [])).rejects.toThrow("dish 99 not found");
        await expect(service.execute(NaN, [])).rejects.toThrow("dish NaN not found");
    });
});
