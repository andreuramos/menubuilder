// tslint:disable:no-console
import {Container} from "../../menubuilder/application/Container";
import {GetGroceryList} from "../../menubuilder/services/GetGroceryList";
import {runCommand} from "./runner";

runCommand(async () => {
    const list = await Container.get(GetGroceryList).execute();
    const items = list.getItems();
    if (items.length === 0) {
        console.log("Nothing to buy: the dishes of this week have no ingredients");
        return;
    }
    for (const item of items) {
        const unit = item.unit === "unit" ? "" : " " + item.unit;
        console.log(` [ ] ${item.name}: ${item.quantity}${unit}  (${item.dishes.join(", ")})`);
    }
});
