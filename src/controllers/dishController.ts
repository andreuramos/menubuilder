import express from "express";
import {Category} from "../menubuilder/entities/Category";
import {Ingredient} from "../menubuilder/entities/Ingredient";
import {CreateDish} from "../menubuilder/services/CreateDish";
import {GetDish} from "../menubuilder/services/GetDish";
import {GetDishes} from "../menubuilder/services/GetDishes";
import {SetDishIngredients} from "../menubuilder/services/SetDishIngredients";

export class DishController {
    constructor(
        private createDish: CreateDish,
        private getDishes: GetDishes,
        private getDish: GetDish,
        private setDishIngredients: SetDishIngredients,
    ) {}

    public async add(req: express.Request, res: express.Response): Promise<void> {
        const dish = await this.createDish.execute({
            name: req.body.name,
            category: new Category(req.body.category),
            ingredients: Ingredient.listFromData(req.body.ingredients),
            recipe: req.body.recipe,
        });
        res.status(201).json(dish);
    }

    public async list(req: express.Request, res: express.Response): Promise<void> {
        res.json(await this.getDishes.execute());
    }

    public async get(req: express.Request, res: express.Response): Promise<void> {
        res.json(await this.getDish.execute(Number(req.params.id)));
    }

    public async setIngredients(req: express.Request, res: express.Response): Promise<void> {
        const dish = await this.setDishIngredients.execute(
            Number(req.params.id),
            Ingredient.listFromData(req.body.ingredients),
        );
        res.json(dish);
    }
}
