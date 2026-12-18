import {GroceryList} from "../entities/GroceryList";
import {NotFoundError} from "../errors";
import {GetMenu} from "./GetMenu";

export class GetGroceryList
{
    constructor(private getMenu: GetMenu) {}

    /**
     * Returns the groceries needed for the current week menu.
     */
    public async execute(): Promise<GroceryList>
    {
        const menu = await this.getMenu.execute();
        if (!menu) {
            throw new NotFoundError("there is no menu for the current week");
        }
        return GroceryList.fromMenu(menu);
    }
}
