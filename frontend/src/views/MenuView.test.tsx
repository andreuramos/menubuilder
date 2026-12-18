import {render, screen, within} from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import {vi} from "vitest";
import * as client from "../api/client";
import type {Dish, Menu} from "../api/types";
import {MenuView} from "./MenuView";

vi.mock("../api/client");

const dish = (id: number, name: string, category: string): Dish => ({
  id, name, category, recipe: "", ingredients: [{name: "patata", quantity: 300, unit: "g"}],
});

const menu = (monday: Dish): Menu => ({
  year: 2026,
  weekNumber: 51,
  dishes: {monday, tuesday: dish(2, "Pollo asado", "carne"), wednesday: null, thursday: null, friday: null},
});

describe("MenuView", () => {
  beforeEach(() => {
    vi.resetAllMocks();
  });

  it("offers to generate the menu when there is none", async () => {
    vi.mocked(client.getMenu).mockResolvedValue(null);
    vi.mocked(client.generateMenu).mockResolvedValue(menu(dish(1, "Merluza", "pescado")));

    render(<MenuView />);
    await userEvent.click(await screen.findByRole("button", {name: "Generate menu"}));

    expect(await screen.findByRole("heading", {name: "Week 51, 2026"})).toBeInTheDocument();
    expect(within(screen.getByRole("listitem", {name: "Monday"})).getByText("Merluza")).toBeInTheDocument();
  });

  it("swaps the dish of a day", async () => {
    vi.mocked(client.getMenu).mockResolvedValue(menu(dish(1, "Merluza", "pescado")));
    vi.mocked(client.replaceDish).mockResolvedValue(menu(dish(3, "Lubina", "pescado")));

    render(<MenuView />);
    const monday = await screen.findByRole("listitem", {name: "Monday"});
    await userEvent.click(within(monday).getByRole("button", {name: "Swap"}));

    expect(client.replaceDish).toHaveBeenCalledWith("monday");
    expect(await within(monday).findByText("Lubina")).toBeInTheDocument();
  });

  it("shows why a swap failed", async () => {
    vi.mocked(client.getMenu).mockResolvedValue(menu(dish(1, "Merluza", "pescado")));
    vi.mocked(client.replaceDish).mockRejectedValue(new Error("no other pescado dish available for monday"));

    render(<MenuView />);
    const monday = await screen.findByRole("listitem", {name: "Monday"});
    await userEvent.click(within(monday).getByRole("button", {name: "Swap"}));

    expect(await screen.findByRole("alert")).toHaveTextContent("no other pescado dish available for monday");
  });

  it("asks before regenerating the whole week", async () => {
    vi.mocked(client.getMenu).mockResolvedValue(menu(dish(1, "Merluza", "pescado")));
    vi.spyOn(window, "confirm").mockReturnValue(false);

    render(<MenuView />);
    await userEvent.click(await screen.findByRole("button", {name: "Regenerate"}));

    expect(client.generateMenu).not.toHaveBeenCalled();
  });
});
