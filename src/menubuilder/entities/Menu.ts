import {ValidationError} from "../errors";
import {Dish} from "./Dish";

export const WEEKDAYS = ["monday", "tuesday", "wednesday", "thursday", "friday"];

/**
 * Category served each weekday, so the week is balanced.
 */
export const SLOT_CATEGORIES: {[slot: string]: string} = {
    monday: "pescado",
    tuesday: "carne",
    wednesday: "legumbre",
    thursday: "pasta",
    friday: "verdura",
};

export class Menu
{
    public static isValidSlot(slot: string): boolean {
        return WEEKDAYS.indexOf(slot) !== -1;
    }

    private slots: {[slot: string]: Dish} = {};
    private weekNumber: number;
    private year: number;

    public addDish(dish: Dish, weekday: string) {
        if (!Menu.isValidSlot(weekday)) {
            throw new ValidationError(weekday + " is not a valid slot");
        }
        this.slots[weekday] = dish;
    }

    public dishes(): {[slot: string]: Dish} {
        const dishes = {};
        for (const weekday of WEEKDAYS) {
            dishes[weekday] = this.slots[weekday] || null;
        }
        return dishes;
    }

    public setWeekNumber(week: number) {
        this.weekNumber = week;
    }

    public getWeekNumber() {
        return this.weekNumber;
    }

    public setYear(year: number) {
        this.year = year;
    }

    public getYear() {
        return this.year;
    }

    public toJSON() {
        return {
            year: this.year,
            weekNumber: this.weekNumber,
            dishes: this.dishes(),
        };
    }
}
