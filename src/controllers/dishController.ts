import express from "express";
import {Category} from "../menubuilder/entities/Category";
import {Ingredient} from "../menubuilder/entities/Ingredient";
import {CreateDish} from "../menubuilder/services/CreateDish";
import {IDishRequest} from "../menubuilder/services/DishRequest";
import {GetDish} from "../menubuilder/services/GetDish";
import {GetDishes} from "../menubuilder/services/GetDishes";
import {SetDishIngredients} from "../menubuilder/services/SetDishIngredients";
import {UpdateDish} from "../menubuilder/services/UpdateDish";

export class DishController {
    private static dishRequest(req: express.Request): IDishRequest {
        return {
            name: req.body.name,
            category: new Category(req.body.category),
            ingredients: Ingredient.listFromData(req.body.ingredients),
            recipe: req.body.recipe,
        };
    }

    constructor(
        private createDish: CreateDish,
        private getDishes: GetDishes,
        private getDish: GetDish,
        private setDishIngredients: SetDishIngredients,
        private updateDish: UpdateDish,
    ) {}

    public async add(req: express.Request, res: express.Response): Promise<void> {
        res.status(201).json(await this.createDish.execute(DishController.dishRequest(req)));
    }

    public async update(req: express.Request, res: express.Response): Promise<void> {
        res.json(await this.updateDish.execute(Number(req.params.id), DishController.dishRequest(req)));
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
