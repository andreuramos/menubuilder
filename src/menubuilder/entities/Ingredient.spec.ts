import {Ingredient} from "./Ingredient";

describe("Ingredient", () => {
    it("normalizes name and unit", () => {
        const ingredient = new Ingredient("  Arroz ", 200, " G ");

        expect(ingredient.getName()).toBe("arroz");
        expect(ingredient.getQuantity()).toBe(200);
        expect(ingredient.getUnit()).toBe("g");
    });

    it("defaults to units when no unit is given", () => {
        expect(new Ingredient("huevo", 2).getUnit()).toBe("unit");
    });

    it("requires a name", () => {
        expect(() => new Ingredient("", 1)).toThrow("ingredient name is required");
    });

    it("requires a positive quantity", () => {
        expect(() => new Ingredient("sal", 0)).toThrow("quantity of sal must be a positive number");
        expect(() => new Ingredient("sal", NaN)).toThrow("quantity of sal must be a positive number");
    });

    it("builds from request data", () => {
        const ingredient = Ingredient.fromData({name: "Leche", quantity: "1.5", unit: "l"});

        expect(ingredient.getQuantity()).toBe(1.5);
        expect(() => Ingredient.fromData("leche")).toThrow("ingredient must be an object");
    });

    it("builds a list from request data", () => {
        expect(Ingredient.listFromData(undefined)).toEqual([]);
        expect(Ingredient.listFromData([{name: "sal", quantity: 1}])).toEqual([new Ingredient("sal", 1)]);
        expect(() => Ingredient.listFromData("sal")).toThrow("ingredients must be a list");
    });
});
