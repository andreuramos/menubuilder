import {Menu} from "../entities/Menu";

export interface IMenuRepository
{
    save(menu: Menu): Promise<void>;
    getByWeek(year: number, weekNumber: number): Promise<Menu>;
    delete(menu: Menu): Promise<void>;
}
