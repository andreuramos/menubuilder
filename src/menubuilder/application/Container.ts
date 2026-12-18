import {PgDishRepository} from "../external/PgDishRepository";
import {PgMenuRepository} from "../external/PgMenuRepository";
import {BuildMenu} from "../services/BuildMenu";
import {CreateDish} from "../services/CreateDish";
import {GetDish} from "../services/GetDish";
import {GetDishes} from "../services/GetDishes";
import {GetGroceryList} from "../services/GetGroceryList";
import {GetMenu} from "../services/GetMenu";
import {MenuFactory} from "../services/MenuFactory";
import {ReplaceDish} from "../services/ReplaceDish";
import {SetDishIngredients} from "../services/SetDishIngredients";
import {UpdateDish} from "../services/UpdateDish";
import {WeekCalculator} from "../services/WeekCalculator";

type Constructor<T> = new (...args: any[]) => T;

/**
 * Minimal dependency container: wires every service once and hands out
 * shared instances by class.
 */
export class Container
{
    public static build(): Container
    {
        const weekCalculator = new WeekCalculator();
        const dishRepository = new PgDishRepository();
        const menuRepository = new PgMenuRepository(dishRepository);
        const getMenu = new GetMenu(weekCalculator, menuRepository);

        const container = new Container();
        container.register(WeekCalculator, weekCalculator);
        container.register(PgDishRepository, dishRepository);
        container.register(PgMenuRepository, menuRepository);
        container.register(GetMenu, getMenu);
        container.register(GetGroceryList, new GetGroceryList(getMenu));
        container.register(CreateDish, new CreateDish(dishRepository));
        container.register(GetDishes, new GetDishes(dishRepository));
        const getDish = new GetDish(dishRepository);
        container.register(GetDish, getDish);
        container.register(SetDishIngredients, new SetDishIngredients(getDish, dishRepository));
        container.register(UpdateDish, new UpdateDish(getDish, dishRepository));
        container.register(BuildMenu, new BuildMenu(
            new MenuFactory(dishRepository, weekCalculator),
            menuRepository,
            getMenu,
        ));
        container.register(ReplaceDish, new ReplaceDish(getMenu, dishRepository, menuRepository));
        return container;
    }

    public static get<T>(requestedClass: Constructor<T>): T
    {
        if (!this.instance) {
            this.instance = this.build();
        }
        return this.instance.resolve(requestedClass);
    }

    private static instance: Container;

    private services = new Map<Constructor<any>, any>();

    public register<T>(requestedClass: Constructor<T>, service: T): void
    {
        this.services.set(requestedClass, service);
    }

    public resolve<T>(requestedClass: Constructor<T>): T
    {
        if (!this.services.has(requestedClass)) {
            throw new Error(requestedClass.name + " is not registered in the container");
        }
        return this.services.get(requestedClass);
    }
}
