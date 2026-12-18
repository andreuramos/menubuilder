import {Dish} from "./Dish";
import {GroceryList} from "./GroceryList";
import {Ingredient} from "./Ingredient";
import {Menu} from "./Menu";

describe("Grocery List", () => {
    const menu = new Menu();
    menu.setYear(2026);
    menu.setWeekNumber(51);
    menu.addDish(new Dish(1, "Merluza al horno", "pescado", [
        new Ingredient("merluza", 600, "g"),
        new Ingredient("patata", 300, "g"),
        new Ingredient("aceite", 0.1, "l"),
    ]), "monday");
    menu.addDish(new Dish(2, "Tortilla", "especial", [
        new Ingredient("patata", 500, "g"),
        new Ingredient("huevo", 6),
        new Ingredient("aceite", 0.2, "l"),
    ]), "tuesday");
    menu.addDish(new Dish(3, "Huevos rotos", "especial", [
        new Ingredient("huevo", 4),
        new Ingredient("patata", 1, "kg"),
    ]), "wednesday");

    const list = GroceryList.fromMenu(menu);

    it("sums quantities of the same ingredient and unit", () => {
        expect(list.getItems()).toContainEqual({
            name: "patata", quantity: 800, unit: "g", dishes: ["Merluza al horno", "Tortilla"],
        });
        expect(list.getItems()).toContainEqual({
            name: "huevo", quantity: 10, unit: "unit", dishes: ["Tortilla", "Huevos rotos"],
        });
    });

    it("keeps different units apart", () => {
        expect(list.getItems()).toContainEqual({
            name: "patata", quantity: 1, unit: "kg", dishes: ["Huevos rotos"],
        });
    });

    it("avoids floating point noise", () => {
        expect(list.getItems().find((item) => item.name === "aceite").quantity).toBe(0.3);
    });

    it("is sorted by name", () => {
        expect(list.getItems().map((item) => item.name))
            .toEqual(["aceite", "huevo", "merluza", "patata", "patata"]);
    });

    it("is empty for a menu without ingredients", () => {
        expect(GroceryList.fromMenu(new Menu()).getItems()).toEqual([]);
    });

    it("serializes with its week", () => {
        expect(JSON.parse(JSON.stringify(list)).weekNumber).toBe(51);
        expect(JSON.parse(JSON.stringify(list)).year).toBe(2026);
    });
});
