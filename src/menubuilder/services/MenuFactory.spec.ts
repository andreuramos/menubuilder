import {Dish} from "../entities/Dish";
import {Menu} from "../entities/Menu";
import {InMemoryDishRepository} from "../testing/InMemoryDishRepository";
import {MenuFactory} from "./MenuFactory";
import {WeekCalculator} from "./WeekCalculator";

describe("Menu Factory", () => {
    it("returns a menu for the current week", async () => {
        const calculator = new WeekCalculator();
        const menu = await new MenuFactory(new InMemoryDishRepository([]), calculator).execute();

        expect(menu).toBeInstanceOf(Menu);
        expect(menu.getWeekNumber()).toBe(calculator.execute());
        expect(menu.getYear()).toBe(calculator.year());
    });

    it("assigns a dish of each slot's category", async () => {
        const fish = new Dish(1, "Merluza", "pescado");
        const pasta = new Dish(2, "Macarrones", "pasta");
        const factory = new MenuFactory(new InMemoryDishRepository([fish, pasta]), new WeekCalculator());

        const menu = await factory.execute();

        expect(menu.dishes().monday).toBe(fish);
        expect(menu.dishes().thursday).toBe(pasta);
    });

    it("leaves slots empty when there are no dishes of that category", async () => {
        const factory = new MenuFactory(new InMemoryDishRepository([]), new WeekCalculator());

        const menu = await factory.execute();

        expect(menu.dishes().tuesday).toBeNull();
    });
});
