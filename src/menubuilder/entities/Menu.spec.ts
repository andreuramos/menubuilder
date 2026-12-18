import {Dish} from "./Dish";
import {Menu} from "./Menu";

describe("Menu", () => {
    it("lists every weekday, with null for empty slots", () => {
        const menu = new Menu();
        const dish = new Dish(1, "Lentejas", "legumbre");
        menu.addDish(dish, "wednesday");

        expect(menu.dishes()).toEqual({
            monday: null, tuesday: null, wednesday: dish, thursday: null, friday: null,
        });
    });

    it("rejects unknown slots", () => {
        expect(() => new Menu().addDish(new Dish(1, "x", "carne"), "sunday"))
            .toThrow("sunday is not a valid slot");
    });

    it("serializes week, year and dishes", () => {
        const menu = new Menu();
        menu.setYear(2026);
        menu.setWeekNumber(51);

        expect(JSON.parse(JSON.stringify(menu))).toEqual({
            year: 2026,
            weekNumber: 51,
            dishes: {monday: null, tuesday: null, wednesday: null, thursday: null, friday: null},
        });
    });
});
