import {act, render, screen} from "@testing-library/react";
import {App} from "./App";

describe("App", () => {
  afterEach(() => {
    window.location.hash = "";
  });

  it("renders the title and starts on the menu", () => {
    render(<App />);

    expect(screen.getByRole("heading", {name: "Menubuilder"})).toBeInTheDocument();
    expect(screen.getByRole("link", {name: "Menu"})).toHaveAttribute("aria-current", "page");
  });

  it("follows the url hash", () => {
    render(<App />);

    act(() => {
      window.location.hash = "#dishes";
      window.dispatchEvent(new HashChangeEvent("hashchange"));
    });

    expect(screen.getByRole("link", {name: "Dishes"})).toHaveAttribute("aria-current", "page");
  });
});
