import {EntityManager, getConnection} from "typeorm";
import {Dish} from "../entities/Dish";
import {Ingredient} from "../entities/Ingredient";
import {IDishData, IDishRepository} from "../interfaces/IDishRepository";
import {Dishes} from "./entities/Dishes";
import {DishIngredients} from "./entities/DishIngredients";

export class PgDishRepository implements IDishRepository
{
    public async getById(id: number): Promise<Dish>
    {
        const dish = await getConnection().getRepository(Dishes)
            .createQueryBuilder("dish")
            .where("dish.id = :id", {id})
            .getOne();

        return dish ? (await this.hydrate([dish]))[0] : null;
    }

    public async getRandomByCategory(category: string, excludeIds: number[] = []): Promise<Dish> {
        const query = getConnection()
            .getRepository(Dishes)
            .createQueryBuilder("dish")
            .where("dish.category = :category", {category});
        if (excludeIds.length > 0) {
            query.andWhere("dish.id NOT IN (:...excludeIds)", {excludeIds});
        }
        const dish = await query.orderBy("RANDOM()").getOne();

        return dish ? (await this.hydrate([dish]))[0] : null;
    }

    public async add(data: IDishData): Promise<Dish> {
        return getConnection().transaction(async (manager) => {
            const result = await manager.getRepository(Dishes).insert({
                name: data.name,
                category: data.category,
                recipe: data.recipe,
            });
            const id = result.identifiers[0].id;
            await this.insertIngredients(manager, id, data.ingredients);
            return new Dish(id, data.name, data.category, data.ingredients, data.recipe);
        });
    }

    public async update(id: number, data: IDishData): Promise<void> {
        await getConnection().transaction(async (manager) => {
            await manager.getRepository(Dishes).update(id, {
                name: data.name,
                category: data.category,
                recipe: data.recipe,
            });
            await manager.getRepository(DishIngredients).delete({dishid: id});
            await this.insertIngredients(manager, id, data.ingredients);
        });
    }

    public async setIngredients(dishId: number, ingredients: Ingredient[]): Promise<void> {
        await getConnection().transaction(async (manager) => {
            await manager.getRepository(DishIngredients).delete({dishid: dishId});
            await this.insertIngredients(manager, dishId, ingredients);
        });
    }

    public async getAll(): Promise<Dish[]> {
        const dishes = await getConnection()
            .getRepository(Dishes)
            .createQueryBuilder("dish")
            .orderBy("dish.id")
            .getMany();

        return this.hydrate(dishes);
    }

    private async insertIngredients(manager: EntityManager, dishId: number, ingredients: Ingredient[]) {
        if (ingredients.length === 0) {
            return;
        }
        await manager.getRepository(DishIngredients).insert(ingredients.map((ingredient) => ({
            dishid: dishId,
            name: ingredient.getName(),
            quantity: String(ingredient.getQuantity()),
            unit: ingredient.getUnit(),
        })));
    }

    /**
     * Loads the ingredients of every given dish in a single query.
     */
    private async hydrate(rows: Dishes[]): Promise<Dish[]> {
        if (rows.length === 0) {
            return [];
        }
        const ingredientRows = await getConnection()
            .getRepository(DishIngredients)
            .createQueryBuilder("ingredient")
            .where("ingredient.dishid IN (:...ids)", {ids: rows.map((row) => row.id)})
            .orderBy("ingredient.id")
            .getMany();

        return rows.map((row) => new Dish(
            row.id,
            row.name,
            row.category,
            ingredientRows
                .filter((ingredient) => ingredient.dishid === row.id)
                .map((ingredient) => new Ingredient(
                    ingredient.name,
                    parseFloat(ingredient.quantity),
                    ingredient.unit,
                )),
            row.recipe,
        ));
    }
}
