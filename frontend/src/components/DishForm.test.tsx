import {render, screen} from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import {vi} from "vitest";
import type {Dish} from "../api/types";
import {DishForm} from "./DishForm";

const categories = ["pescado", "carne", "especial"];

describe("DishForm", () => {
  it("submits a new dish with its ingredients and recipe", async () => {
    const user = userEvent.setup();
    const onSubmit = vi.fn().mockResolvedValue(undefined);
    render(<DishForm categories={categories} onSubmit={onSubmit} onCancel={vi.fn()} />);

    await user.type(screen.getByLabelText("Name"), "Tortilla");
    await user.selectOptions(screen.getByLabelText("Category"), "especial");
    await user.type(screen.getByLabelText("Ingredient 1 name"), "huevo");
    await user.type(screen.getByLabelText("Ingredient 1 quantity"), "6");
    await user.click(screen.getByRole("button", {name: "+ Add ingredient"}));
    await user.type(screen.getByLabelText("Ingredient 2 name"), "patata");
    await user.type(screen.getByLabelText("Ingredient 2 quantity"), "500");
    await user.type(screen.getByLabelText("Ingredient 2 unit"), "g");
    await user.click(screen.getByRole("button", {name: "+ Add ingredient"}));
    await user.type(screen.getByLabelText("Recipe"), "Batir los huevos");
    await user.click(screen.getByRole("button", {name: "Save dish"}));

    expect(onSubmit).toHaveBeenCalledWith({
      name: "Tortilla",
      category: "especial",
      recipe: "Batir los huevos",
      ingredients: [
        {name: "huevo", quantity: 6, unit: undefined},
        {name: "patata", quantity: 500, unit: "g"},
      ],
    });
  });

  it("prefills an existing dish", () => {
    const dish: Dish = {
      id: 1,
      name: "Merluza",
      category: "pescado",
      recipe: "Al horno",
      ingredients: [{name: "limón", quantity: 1, unit: "unit"}],
    };
    render(<DishForm categories={categories} dish={dish} onSubmit={vi.fn()} onCancel={vi.fn()} />);

    expect(screen.getByRole("heading", {name: "Edit Merluza"})).toBeInTheDocument();
    expect(screen.getByLabelText("Name")).toHaveValue("Merluza");
    expect(screen.getByLabelText("Ingredient 1 name")).toHaveValue("limón");
    expect(screen.getByLabelText("Ingredient 1 unit")).toHaveValue("");
    expect(screen.getByLabelText("Recipe")).toHaveValue("Al horno");
  });

  it("removes ingredient rows", async () => {
    const user = userEvent.setup();
    const onSubmit = vi.fn().mockResolvedValue(undefined);
    render(<DishForm categories={categories} onSubmit={onSubmit} onCancel={vi.fn()} />);

    await user.type(screen.getByLabelText("Name"), "Pisto");
    await user.type(screen.getByLabelText("Ingredient 1 name"), "tomate");
    await user.click(screen.getByRole("button", {name: "Remove ingredient 1"}));
    await user.click(screen.getByRole("button", {name: "Save dish"}));

    expect(onSubmit).toHaveBeenCalledWith(expect.objectContaining({ingredients: []}));
  });

  it("shows server errors", async () => {
    const user = userEvent.setup();
    const onSubmit = vi.fn().mockRejectedValue(new Error("quantity of sal must be a positive number"));
    render(<DishForm categories={categories} onSubmit={onSubmit} onCancel={vi.fn()} />);

    await user.type(screen.getByLabelText("Name"), "Pisto");
    await user.click(screen.getByRole("button", {name: "Save dish"}));

    expect(await screen.findByRole("alert")).toHaveTextContent("quantity of sal must be a positive number");
    expect(screen.getByRole("button", {name: "Save dish"})).toBeEnabled();
  });
});
