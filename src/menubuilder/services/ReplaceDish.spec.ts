import {Dish} from "../entities/Dish";
import {Menu} from "../entities/Menu";
import {IDishRepository} from "../interfaces/IDishRepository";
import {IMenuRepository} from "../interfaces/IMenuRepository";
import {GetMenu} from "./GetMenu";
import {ReplaceDish} from "./ReplaceDish";
import {WeekCalculator} from "./WeekCalculator";

const merluza = new Dish(1, "Merluza", "pescado");
const lubina = new Dish(2, "Lubina", "pescado");

function setup(menu: Menu, dishes: Dish[]) {
    const calls = [];
    const menuRepository: IMenuRepository = {
        async delete(m: Menu) { calls.push("delete"); },
        async save(m: Menu) { calls.push("save"); },
        async getByWeek() { return menu; },
    };
    const dishRepository: IDishRepository = {
        async getRandomByCategory(category: string, excludeIds: number[] = []) {
            return dishes.find((d) => d.getCategory() === category && excludeIds.indexOf(d.getId()) === -1)
                || null;
        },
        async add() { return; },
        async getById() { return null; },
        async getAll() { return dishes; },
    };
    const getMenu = new GetMenu(new WeekCalculator(), menuRepository);
    return {service: new ReplaceDish(getMenu, dishRepository, menuRepository), calls};
}

describe("Replace Dish", () => {
    it("replaces the slot with a different dish of its category and persists the menu", async () => {
        const menu = new Menu();
        menu.addDish(merluza, "monday");
        const {service, calls} = setup(menu, [merluza, lubina]);

        const result = await service.execute("monday");

        expect(result.dishes().monday).toBe(lubina);
        expect(calls).toEqual(["delete", "save"]);
    });

    it("fills an empty slot", async () => {
        const {service} = setup(new Menu(), [merluza]);

        const result = await service.execute("monday");

        expect(result.dishes().monday).toBe(merluza);
    });

    it("rejects invalid slots", async () => {
        const {service} = setup(new Menu(), []);

        await expect(service.execute("sunday")).rejects.toThrow("sunday is not a valid slot");
    });

    it("fails when there is no menu", async () => {
        const {service} = setup(null, []);

        await expect(service.execute("monday")).rejects.toThrow("there is no menu for the current week");
    });

    it("fails when there is no alternative dish", async () => {
        const menu = new Menu();
        menu.addDish(merluza, "monday");
        const {service} = setup(menu, [merluza]);

        await expect(service.execute("monday")).rejects.toThrow("no other pescado dish available for monday");
    });
});
