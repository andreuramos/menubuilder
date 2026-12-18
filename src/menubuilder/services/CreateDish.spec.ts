import {Category} from "../entities/Category";
import {Dish} from "../entities/Dish";
import {IDishRepository} from "../interfaces/IDishRepository";
import {CreateDish} from "./CreateDish";

describe("Create Dish", () => {
    it("stores the dish name and category", async () => {
        const added = [];
        const dishRepository: IDishRepository = {
            async add(data: object): Promise<void> { added.push(data); },
            async getAll(): Promise<Dish[]> { return []; },
            async getById(id: number): Promise<Dish> { return null; },
            async getRandomByCategory(category: string): Promise<Dish> { return null; },
        };

        await new CreateDish(dishRepository).execute("Lentejas", new Category("legumbre"));

        expect(added).toEqual([{name: "Lentejas", category: "legumbre"}]);
    });

    it("rejects empty names", async () => {
        const dishRepository: IDishRepository = {
            async add(data: object): Promise<void> { return; },
            async getAll(): Promise<Dish[]> { return []; },
            async getById(id: number): Promise<Dish> { return null; },
            async getRandomByCategory(category: string): Promise<Dish> { return null; },
        };

        await expect(new CreateDish(dishRepository).execute("  ", new Category("carne")))
            .rejects.toThrow("dish name is required");
    });
});
