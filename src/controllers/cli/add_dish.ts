// tslint:disable:no-console
import {Container} from "../../menubuilder/application/Container";
import {Category} from "../../menubuilder/entities/Category";
import {CreateDish} from "../../menubuilder/services/CreateDish";
import {runCommand} from "./runner";

runCommand(async (args) => {
    const [categoryName, ...nameParts] = args;
    const dish = await Container.get(CreateDish).execute({
        name: nameParts.join(" "),
        category: new Category(categoryName),
    });
    console.log(`Dish #${dish.getId()} "${dish.getName()}" added`);
});
