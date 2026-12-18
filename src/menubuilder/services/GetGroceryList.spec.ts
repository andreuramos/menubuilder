import {Dish} from "../entities/Dish";
import {Ingredient} from "../entities/Ingredient";
import {Menu} from "../entities/Menu";
import {IMenuRepository} from "../interfaces/IMenuRepository";
import {GetGroceryList} from "./GetGroceryList";
import {GetMenu} from "./GetMenu";
import {WeekCalculator} from "./WeekCalculator";

function serviceFor(menu: Menu): GetGroceryList {
    const menuRepository: IMenuRepository = {
        async delete() { return; },
        async save() { return; },
        async getByWeek() { return menu; },
    };
    return new GetGroceryList(new GetMenu(new WeekCalculator(), menuRepository));
}

describe("Get Grocery List", () => {
    it("builds the grocery list of the current menu", async () => {
        const menu = new Menu();
        menu.addDish(new Dish(1, "Tortilla", "especial", [new Ingredient("huevo", 6)]), "monday");

        const list = await serviceFor(menu).execute();

        expect(list.getItems()).toEqual([{name: "huevo", quantity: 6, unit: "unit", dishes: ["Tortilla"]}]);
    });

    it("fails when there is no menu", async () => {
        await expect(serviceFor(null).execute()).rejects.toThrow("there is no menu for the current week");
    });
});
