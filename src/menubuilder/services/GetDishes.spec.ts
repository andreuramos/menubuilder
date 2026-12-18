import {Dish} from "../entities/Dish";
import {InMemoryDishRepository} from "../testing/InMemoryDishRepository";
import {GetDishes} from "./GetDishes";

describe("Get Dishes", () => {
    it("returns every dish", async () => {
        const dish = new Dish(1, "name", "carne");
        const service = new GetDishes(new InMemoryDishRepository([dish]));

        expect(await service.execute()).toEqual([dish]);
    });
});
