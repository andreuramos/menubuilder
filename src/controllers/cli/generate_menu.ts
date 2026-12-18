// tslint:disable:no-console
import {Container} from "../../menubuilder/application/Container";
import {BuildMenu} from "../../menubuilder/services/BuildMenu";
import {runCommand} from "./runner";

runCommand(async () => {
    const menu = await Container.get(BuildMenu).execute();
    console.log(`Menu for week ${menu.getWeekNumber()} of ${menu.getYear()}`);
    const dishes = menu.dishes();
    for (const weekday of Object.keys(dishes)) {
        console.log(` * ${weekday}: ${dishes[weekday] ? dishes[weekday].getName() : "-"}`);
    }
});
