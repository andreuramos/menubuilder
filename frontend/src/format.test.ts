import {capitalize, formatQuantity} from "./format";

describe("formatQuantity", () => {
  it("shows the unit", () => {
    expect(formatQuantity(600, "g")).toBe("600 g");
  });

  it("omits the generic unit", () => {
    expect(formatQuantity(2, "unit")).toBe("2");
  });

  it("rounds to two decimals", () => {
    expect(formatQuantity(0.1 + 0.2, "l")).toBe("0.3 l");
  });
});

describe("capitalize", () => {
  it("uppercases the first letter", () => {
    expect(capitalize("monday")).toBe("Monday");
  });
});
