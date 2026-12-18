import type {Dish, DishInput, GroceryList, Menu, Weekday} from "./types";

export class ApiError extends Error {
  constructor(public readonly status: number, message: string) {
    super(message);
    this.name = "ApiError";
  }
}

const BASE_URL = "/api";

async function request<T>(method: string, path: string, body?: unknown): Promise<T> {
  const response = await fetch(BASE_URL + path, {
    method,
    headers: body === undefined ? undefined : {"Content-Type": "application/json"},
    body: body === undefined ? undefined : JSON.stringify(body),
  });
  const data = await response.json().catch(() => null);
  if (!response.ok) {
    const message = data && typeof data.error === "string" ? data.error : `Request failed (${response.status})`;
    throw new ApiError(response.status, message);
  }
  return data as T;
}

/** Returns the current week menu, or null when it has not been generated yet. */
export async function getMenu(): Promise<Menu | null> {
  try {
    return await request<Menu>("GET", "/menu");
  } catch (err) {
    if (err instanceof ApiError && err.status === 404) {
      return null;
    }
    throw err;
  }
}

export const generateMenu = () => request<Menu>("POST", "/menu");

export const replaceDish = (slot: Weekday) => request<Menu>("PUT", `/menu/replace/${slot}`);

export const getGroceries = () => request<GroceryList>("GET", "/menu/groceries");

export const getCategories = () => request<string[]>("GET", "/categories");

export const getDishes = () => request<Dish[]>("GET", "/dish");

export const createDish = (dish: DishInput) => request<Dish>("POST", "/dish", dish);

export const updateDish = (id: number, dish: DishInput) => request<Dish>("PUT", `/dish/${id}`, dish);
