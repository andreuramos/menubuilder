import {ValidationError} from "../errors";

export const DEFAULT_UNIT = "unit";

/**
 * An amount of something a dish needs, e.g. 200 g of rice.
 * Names and units are normalized so they can be aggregated in a grocery list.
 */
export class Ingredient
{
    public static fromData(data: any): Ingredient {
        if (!data || typeof data !== "object") {
            throw new ValidationError("ingredient must be an object with name, quantity and unit");
        }
        return new Ingredient(data.name, Number(data.quantity), data.unit);
    }

    public static listFromData(data: any): Ingredient[] {
        if (data === undefined || data === null) {
            return [];
        }
        if (!Array.isArray(data)) {
            throw new ValidationError("ingredients must be a list");
        }
        return data.map((item) => Ingredient.fromData(item));
    }

    private readonly name: string;
    private readonly quantity: number;
    private readonly unit: string;

    constructor(name: string, quantity: number, unit?: string) {
        if (typeof name !== "string" || name.trim() === "") {
            throw new ValidationError("ingredient name is required");
        }
        if (typeof quantity !== "number" || !isFinite(quantity) || quantity <= 0) {
            throw new ValidationError("quantity of " + name.trim() + " must be a positive number");
        }
        this.name = name.trim().toLowerCase();
        this.quantity = quantity;
        this.unit = (typeof unit === "string" && unit.trim() !== "") ? unit.trim().toLowerCase() : DEFAULT_UNIT;
    }

    public getName(): string {
        return this.name;
    }

    public getQuantity(): number {
        return this.quantity;
    }

    public getUnit(): string {
        return this.unit;
    }
}
