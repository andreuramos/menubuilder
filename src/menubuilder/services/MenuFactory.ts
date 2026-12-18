import {Menu, SLOT_CATEGORIES, WEEKDAYS} from "../entities/Menu";
import {IDishRepository} from "../interfaces/IDishRepository";
import {WeekCalculator} from "./WeekCalculator";

export class MenuFactory
{
    private dishRepository: IDishRepository;
    private weekCalculator: WeekCalculator;

    constructor(dishRepository: IDishRepository, weekCalculator: WeekCalculator) {
        this.dishRepository = dishRepository;
        this.weekCalculator = weekCalculator;
    }

    /**
     * Builds the current week menu, picking a random dish of each slot's category.
     * Slots whose category has no dishes are left empty.
     */
    public async execute(): Promise<Menu>
    {
        const menu = new Menu();
        for (const weekday of WEEKDAYS) {
            const dish = await this.dishRepository.getRandomByCategory(SLOT_CATEGORIES[weekday]);
            if (dish) {
                menu.addDish(dish, weekday);
            }
        }
        const now = new Date();
        menu.setWeekNumber(this.weekCalculator.execute(now));
        menu.setYear(this.weekCalculator.year(now));

        return menu;
    }
}
