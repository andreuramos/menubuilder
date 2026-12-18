import {Category} from "../entities/Category";
import {Dish} from "../entities/Dish";
import {Ingredient} from "../entities/Ingredient";
import {InMemoryDishRepository} from "../testing/InMemoryDishRepository";
import {GetDish} from "./GetDish";
import {UpdateDish} from "./UpdateDish";

describe("Update Dish", () => {
    const setup = () => {
        const repository = new InMemoryDishRepository([new Dish(1, "Tortila", "carne")]);
        return {repository, service: new UpdateDish(new GetDish(repository), repository)};
    };

    it("replaces every field of the dish", async () => {
        const {repository, service} = setup();
        const eggs = new Ingredient("huevo", 6);

        const dish = await service.execute(1, {
            name: "Tortilla",
            category: new Category("especial"),
            ingredients: [eggs],
            recipe: "Batir los huevos",
        });

        expect(dish).toEqual(new Dish(1, "Tortilla", "especial", [eggs], "Batir los huevos"));
        expect(await repository.getById(1)).toEqual(dish);
    });

    it("validates the data", async () => {
        const {service} = setup();

        await expect(service.execute(1, {name: "", category: new Category("carne")}))
            .rejects.toThrow("dish name is required");
    });

    it("fails for unknown dishes", async () => {
        const {service} = setup();

        await expect(service.execute(2, {name: "Pisto", category: new Category("verdura")}))
            .rejects.toThrow("dish 2 not found");
    });
});
