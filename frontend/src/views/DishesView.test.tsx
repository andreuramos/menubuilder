import {render, screen} from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import {vi} from "vitest";
import * as client from "../api/client";
import type {Dish} from "../api/types";
import {DishesView} from "./DishesView";

vi.mock("../api/client");

const merluza: Dish = {
  id: 1, name: "Merluza al horno", category: "pescado", recipe: "Hornear 20 minutos",
  ingredients: [{name: "merluza", quantity: 600, unit: "g"}],
};
const pollo: Dish = {id: 2, name: "Pollo asado", category: "carne", recipe: "", ingredients: []};

describe("DishesView", () => {
  beforeEach(() => {
    vi.resetAllMocks();
    vi.mocked(client.getDishes).mockResolvedValue([merluza, pollo]);
    vi.mocked(client.getCategories).mockResolvedValue(["pescado", "carne"]);
  });

  it("lists dishes with their ingredients and recipe", async () => {
    render(<DishesView />);

    await userEvent.click(await screen.findByText("Merluza al horno"));

    expect(screen.getByText("merluza: 600 g")).toBeInTheDocument();
    expect(screen.getByText("Hornear 20 minutos")).toBeInTheDocument();
  });

  it("filters by category and search", async () => {
    const user = userEvent.setup();
    render(<DishesView />);
    await screen.findByText("Pollo asado");

    await user.click(screen.getByRole("button", {name: "pescado"}));
    expect(screen.queryByText("Pollo asado")).not.toBeInTheDocument();

    await user.click(screen.getByRole("button", {name: "all"}));
    await user.type(screen.getByLabelText("Search dishes"), "pollo");
    expect(screen.queryByText("Merluza al horno")).not.toBeInTheDocument();
    expect(screen.getByText("Pollo asado")).toBeInTheDocument();
  });

  it("creates a dish and shows it in the list", async () => {
    const user = userEvent.setup();
    const created: Dish = {id: 3, name: "Lubina", category: "pescado", recipe: "", ingredients: []};
    vi.mocked(client.createDish).mockResolvedValue(created);
    render(<DishesView />);

    await user.click(await screen.findByRole("button", {name: "New dish"}));
    await user.type(screen.getByLabelText("Name"), "Lubina");
    await user.click(screen.getByRole("button", {name: "Save dish"}));

    expect(client.createDish).toHaveBeenCalledWith(expect.objectContaining({name: "Lubina", category: "pescado"}));
    expect(await screen.findByText("Lubina")).toBeInTheDocument();
  });

  it("edits a dish", async () => {
    const user = userEvent.setup();
    vi.mocked(client.updateDish).mockResolvedValue({...pollo, name: "Pollo al limón"});
    render(<DishesView />);

    await user.click(await screen.findByText("Pollo asado"));
    await user.click(screen.getByRole("button", {name: "Edit Pollo asado"}));
    await user.clear(screen.getByLabelText("Name"));
    await user.type(screen.getByLabelText("Name"), "Pollo al limón");
    await user.click(screen.getByRole("button", {name: "Save dish"}));

    expect(client.updateDish).toHaveBeenCalledWith(2, expect.objectContaining({name: "Pollo al limón"}));
    expect(await screen.findByText("Pollo al limón")).toBeInTheDocument();
    expect(screen.queryByText("Pollo asado")).not.toBeInTheDocument();
  });
});
