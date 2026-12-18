import {render, screen} from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import {vi} from "vitest";
import * as client from "../api/client";
import type {GroceryList} from "../api/types";
import {GroceriesView} from "./GroceriesView";

vi.mock("../api/client", async (importOriginal) => {
  const actual = await importOriginal<typeof client>();
  return {...actual, getGroceries: vi.fn()};
});

const list: GroceryList = {
  year: 2026,
  weekNumber: 51,
  items: [
    {name: "huevo", quantity: 6, unit: "unit", dishes: ["Tortilla"]},
    {name: "patata", quantity: 700, unit: "g", dishes: ["Tortilla", "Merluza"]},
  ],
};

describe("GroceriesView", () => {
  beforeEach(() => {
    window.localStorage.clear();
    vi.mocked(client.getGroceries).mockResolvedValue(list);
  });

  it("lists items with quantities and the dishes needing them", async () => {
    render(<GroceriesView />);

    expect(await screen.findByLabelText(/patata/)).not.toBeChecked();
    expect(screen.getByText("700 g")).toBeInTheDocument();
    expect(screen.getByText("Tortilla, Merluza")).toBeInTheDocument();
  });

  it("remembers checked items for the week", async () => {
    const {unmount} = render(<GroceriesView />);
    await userEvent.click(await screen.findByLabelText(/huevo/));
    expect(screen.getByText("1 of 2 in the basket")).toBeInTheDocument();
    unmount();

    render(<GroceriesView />);

    expect(await screen.findByLabelText(/huevo/)).toBeChecked();
  });

  it("copies the pending items", async () => {
    const user = userEvent.setup();
    render(<GroceriesView />);
    await user.click(await screen.findByLabelText(/huevo/));

    await user.click(screen.getByRole("button", {name: "Copy pending items"}));

    expect(await navigator.clipboard.readText()).toBe("- patata: 700 g");
  });

  it("explains that the menu must be generated first", async () => {
    vi.mocked(client.getGroceries).mockRejectedValue(new client.ApiError(404, "there is no menu"));

    render(<GroceriesView />);

    expect(await screen.findByRole("link", {name: "Generate the menu"})).toHaveAttribute("href", "#menu");
  });
});
