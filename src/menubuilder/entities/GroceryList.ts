import {Menu} from "./Menu";

export interface IGroceryItem {
    name: string;
    quantity: number;
    unit: string;
    dishes: string[];
}

/**
 * Everything to buy for a week: the ingredients of every dish in the menu,
 * summed by name and unit.
 */
export class GroceryList
{
    public static fromMenu(menu: Menu): GroceryList
    {
        const items = new Map<string, IGroceryItem>();
        const dishes = menu.dishes();
        for (const slot of Object.keys(dishes)) {
            const dish = dishes[slot];
            if (!dish) {
                continue;
            }
            for (const ingredient of dish.getIngredients()) {
                const key = ingredient.getName() + "|" + ingredient.getUnit();
                const item = items.get(key) || {
                    name: ingredient.getName(),
                    quantity: 0,
                    unit: ingredient.getUnit(),
                    dishes: [],
                };
                item.quantity = Math.round((item.quantity + ingredient.getQuantity()) * 100) / 100;
                if (item.dishes.indexOf(dish.getName()) === -1) {
                    item.dishes.push(dish.getName());
                }
                items.set(key, item);
            }
        }

        const sorted = Array.from(items.values()).sort((a, b) =>
            a.name.localeCompare(b.name) || a.unit.localeCompare(b.unit),
        );
        return new GroceryList(menu.getYear(), menu.getWeekNumber(), sorted);
    }

    constructor(
        private readonly year: number,
        private readonly weekNumber: number,
        private readonly items: IGroceryItem[],
    ) {}

    public getItems(): IGroceryItem[] {
        return this.items;
    }

    public toJSON() {
        return {
            year: this.year,
            weekNumber: this.weekNumber,
            items: this.items,
        };
    }
}
