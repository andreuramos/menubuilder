import {Menu} from "../entities/Menu";
import {IMenuRepository} from "../interfaces/IMenuRepository";
import {GetMenu} from "./GetMenu";
import {WeekCalculator} from "./WeekCalculator";

describe("Get Menu", () => {
    it("requests current week menu to the repo",  async () => {
        const weekCalculator = new WeekCalculator();
        jest.spyOn(weekCalculator, "execute").mockReturnValue(7);
        jest.spyOn(weekCalculator, "year").mockReturnValue(2026);
        const requested = [];
        const menuRepository: IMenuRepository = {
            async delete(menu: Menu): Promise<void> { return; },
            async save(menu: Menu): Promise<void> { return; },
            async getByWeek(year: number, weekNumber: number): Promise<Menu> {
                requested.push([year, weekNumber]);
                return new Menu();
            },
        };
        const service = new GetMenu(weekCalculator, menuRepository);

        const response = await service.execute();

        expect(response).toBeInstanceOf(Menu);
        expect(requested).toEqual([[2026, 7]]);
    });
});
