import {getConnection} from "typeorm";
import {Dish} from "../entities/Dish";
import {Menu} from "../entities/Menu";
import {IMenuRepository} from "../interfaces/IMenuRepository";
import {WeekCalculator} from "../services/WeekCalculator";
import {DishesMenus} from "./entities/DishesMenus";
import {Menus} from "./entities/Menus";
import {PgDishRepository} from "./PgDishRepository";

export class PgMenuRepository implements IMenuRepository
{
    private weekCalculator;
    private dishRepository;

    public constructor() {
        this.weekCalculator = new WeekCalculator();
        this.dishRepository = new PgDishRepository();
    }

    public async save(menu: Menu): Promise<void> {
        const timestamp = new Date();
        const dbMenu = {
            year: menu.getYear(),
            weeknumber: menu.getWeekNumber(),
            createdat: timestamp,
            updatedat: timestamp,
        };
        const insertResult = await getConnection()
            .getRepository(Menus)
            .insert(dbMenu);

        await this.linkDishes(insertResult.identifiers[0].id, menu.dishes());
    }

    public async getByWeek(year: number, weekNumber: number): Promise<Menu>
    {
        const dbMenu = await this.findMenuRow(year, weekNumber);
        if (!dbMenu) {
            return null;
        }
        const menuId = dbMenu.id;
        const menu = this.ormToEntity(dbMenu);

        const dishesMenus = await getConnection().getRepository(DishesMenus)
            .createQueryBuilder("dishesmenus")
            .where("dishesmenus.menuid = :menuId", {menuId})
            .getMany();

        await Promise.all(dishesMenus.map( async (dishmenu) => {
            const dish = await this.dishRepository.getById(dishmenu.dishid);
            menu.addDish(dish, dishmenu.menuslot);
        }));

        return menu;
    }

    public async delete(menu: Menu): Promise<void>
    {
        const dbMenu = await this.findMenuRow(menu.getYear(), menu.getWeekNumber());
        if (!dbMenu) {
            return;
        }
        await getConnection()
            .createQueryBuilder()
            .delete()
            .from(DishesMenus)
            .where("menuid = :menuId", {menuId: dbMenu.id})
            .execute();
        await getConnection()
            .createQueryBuilder()
            .delete()
            .from(Menus)
            .where("id = :id", {id: dbMenu.id})
            .execute();
    }

    private findMenuRow(year: number, weekNumber: number): Promise<Menus>
    {
        return getConnection().getRepository(Menus)
            .createQueryBuilder("menu")
            .where("menu.year = :year", {year})
            .andWhere("menu.weeknumber = :weekNumber", {weekNumber})
            .getOne();
    }

    private ormToEntity(dbMenu: Menus): Menu
    {
        const menu = new Menu();
        menu.setWeekNumber(dbMenu.weeknumber);
        menu.setYear(dbMenu.year);
        return menu;
    }

    private async linkDishes(menuId: number, dishes: {[slot: string]: Dish})
    {
        for (const slot of Object.keys(dishes)) {
            if (!dishes[slot]) {
                continue;
            }
            const dishMenu = {
                menuid: menuId,
                dishid: dishes[slot].getId(),
                menuslot: slot,
            };
            await getConnection().getRepository(DishesMenus)
                .insert(dishMenu);
        }
    }
}
