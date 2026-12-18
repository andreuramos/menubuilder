import {Dish} from "../entities/Dish";
import {Menu} from "../entities/Menu";
import {IDishRepository} from "../interfaces/IDishRepository";
import {MenuFactory} from "./MenuFactory";
import {WeekCalculator} from "./WeekCalculator";

function dishRepositoryWith(dishes: Dish[]): IDishRepository {
    return {
        async getRandomByCategory(category: string): Promise<Dish> {
            return dishes.find((dish) => dish.getCategory() === category) || null;
        },
        async add(data: object): Promise<void> { return; },
        async getById(id: number): Promise<Dish> { return null; },
        async getAll(): Promise<Dish[]> { return dishes; },
    };
}

describe("Menu Factory", () => {
    it("returns a menu for the current week", async () => {
        const calculator = new WeekCalculator();
        const menu = await new MenuFactory(dishRepositoryWith([]), calculator).execute();

        expect(menu).toBeInstanceOf(Menu);
        expect(menu.getWeekNumber()).toBe(calculator.execute());
        expect(menu.getYear()).toBe(calculator.year());
    });

    it("assigns a dish of each slot's category", async () => {
        const fish = new Dish(1, "Merluza", "pescado");
        const pasta = new Dish(2, "Macarrones", "pasta");
        const factory = new MenuFactory(dishRepositoryWith([fish, pasta]), new WeekCalculator());

        const menu = await factory.execute();

        expect(menu.dishes().monday).toBe(fish);
        expect(menu.dishes().thursday).toBe(pasta);
    });

    it("leaves slots empty when there are no dishes of that category", async () => {
        const factory = new MenuFactory(dishRepositoryWith([]), new WeekCalculator());

        const menu = await factory.execute();

        expect(menu.dishes().tuesday).toBeNull();
    });
});
