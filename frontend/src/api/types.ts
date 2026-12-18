export const WEEKDAYS = ["monday", "tuesday", "wednesday", "thursday", "friday"] as const;

export type Weekday = (typeof WEEKDAYS)[number];

export interface Ingredient {
  name: string;
  quantity: number;
  unit: string;
}

export interface Dish {
  id: number;
  name: string;
  category: string;
  ingredients: Ingredient[];
  recipe: string;
}

/** Payload to create or edit a dish. `unit` may be left empty for countable things. */
export interface DishInput {
  name: string;
  category: string;
  ingredients: {name: string; quantity: number; unit?: string}[];
  recipe: string;
}

export interface Menu {
  year: number;
  weekNumber: number;
  dishes: Record<Weekday, Dish | null>;
}

export interface GroceryItem {
  name: string;
  quantity: number;
  unit: string;
  dishes: string[];
}

export interface GroceryList {
  year: number;
  weekNumber: number;
  items: GroceryItem[];
}
