import {Menu, SLOT_CATEGORIES} from "../entities/Menu";
import {NotFoundError, ValidationError} from "../errors";
import {IDishRepository} from "../interfaces/IDishRepository";
import {IMenuRepository} from "../interfaces/IMenuRepository";
import {GetMenu} from "./GetMenu";

export class ReplaceDish
{
    public constructor(
        private getMenu: GetMenu,
        private dishRepository: IDishRepository,
        private menuRepository: IMenuRepository,
    ) {}

    /**
     * Replaces the dish of the given slot of the current menu with another
     * random dish of the slot's category.
     */
    public async execute(slot: string): Promise<Menu>
    {
        if (!Menu.isValidSlot(slot)) {
            throw new ValidationError(slot + " is not a valid slot");
        }
        const menu = await this.getMenu.execute();
        if (!menu) {
            throw new NotFoundError("there is no menu for the current week");
        }

        const current = menu.dishes()[slot];
        const excluded = current ? [current.getId()] : [];
        const dish = await this.dishRepository.getRandomByCategory(SLOT_CATEGORIES[slot], excluded);
        if (!dish) {
            throw new NotFoundError("no other " + SLOT_CATEGORIES[slot] + " dish available for " + slot);
        }

        menu.addDish(dish, slot);
        await this.menuRepository.delete(menu);
        await this.menuRepository.save(menu);
        return menu;
    }
}
