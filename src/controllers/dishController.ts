import express from "express";
import {Category} from "../menubuilder/entities/Category";
import {CreateDish} from "../menubuilder/services/CreateDish";
import {GetDishes} from "../menubuilder/services/GetDishes";

export class DishController {
    constructor(private createDish: CreateDish, private getDishes: GetDishes) {}

    public async add(req: express.Request, res: express.Response): Promise<void> {
        await this.createDish.execute(req.body.name, new Category(req.body.category));
        res.status(201).json({status: "created"});
    }

    public async get(req: express.Request, res: express.Response): Promise<void> {
        res.json(await this.getDishes.execute());
    }
}
