import {WeekCalculator} from "./WeekCalculator";

describe("Week Calculator", () => {
    const calculator = new WeekCalculator();

    it("belongs to the last week of the previous year when january starts on a weekend", () => {
        expect(calculator.execute(new Date(2022, 0, 1))).toBe(52);
        expect(calculator.year(new Date(2022, 0, 1))).toBe(2021);
    });

    it("starts week 1 on the first monday containing a thursday", () => {
        expect(calculator.execute(new Date(2022, 0, 3))).toBe(1);
        expect(calculator.execute(new Date(2022, 0, 9))).toBe(1);
        expect(calculator.execute(new Date(2022, 0, 10))).toBe(2);
    });

    it("can belong to week 1 of the next year", () => {
        expect(calculator.execute(new Date(2024, 11, 30))).toBe(1);
        expect(calculator.year(new Date(2024, 11, 30))).toBe(2025);
    });

    it("handles 53-week years", () => {
        expect(calculator.execute(new Date(2026, 11, 31))).toBe(53);
    });
});
