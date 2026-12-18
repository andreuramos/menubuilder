import express from "express";
import {asyncHandler} from "./controllers/asyncHandler";
import {DishController} from "./controllers/dishController";
import {MenuController} from "./controllers/menuController";
import {Container} from "./menubuilder/application/Container";
import {Category} from "./menubuilder/entities/Category";
import {BuildMenu} from "./menubuilder/services/BuildMenu";
import {CreateDish} from "./menubuilder/services/CreateDish";
import {GetDish} from "./menubuilder/services/GetDish";
import {GetDishes} from "./menubuilder/services/GetDishes";
import {GetGroceryList} from "./menubuilder/services/GetGroceryList";
import {GetMenu} from "./menubuilder/services/GetMenu";
import {ReplaceDish} from "./menubuilder/services/ReplaceDish";
import {SetDishIngredients} from "./menubuilder/services/SetDishIngredients";
import {UpdateDish} from "./menubuilder/services/UpdateDish";

export function routes(): express.Router {
    const router = express.Router();

    const menus = new MenuController(
        Container.get(BuildMenu),
        Container.get(GetMenu),
        Container.get(ReplaceDish),
        Container.get(GetGroceryList),
    );
    const dishes = new DishController(
        Container.get(CreateDish),
        Container.get(GetDishes),
        Container.get(GetDish),
        Container.get(SetDishIngredients),
        Container.get(UpdateDish),
    );

    router.get("/menu", asyncHandler((req, res) => menus.get(req, res)));
    router.post("/menu", asyncHandler((req, res) => menus.build(req, res)));
    router.get("/menu/groceries", asyncHandler((req, res) => menus.groceries(req, res)));
    router.put("/menu/replace/:slot", asyncHandler((req, res) => menus.replace(req, res)));

    router.get("/categories", (req, res) => {
        res.json(Category.NAMES);
    });

    router.get("/dish", asyncHandler((req, res) => dishes.list(req, res)));
    router.post("/dish", asyncHandler((req, res) => dishes.add(req, res)));
    router.get("/dish/:id", asyncHandler((req, res) => dishes.get(req, res)));
    router.put("/dish/:id", asyncHandler((req, res) => dishes.update(req, res)));
    router.put("/dish/:id/ingredients", asyncHandler((req, res) => dishes.setIngredients(req, res)));

    return router;
}
