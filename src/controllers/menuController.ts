import express from "express";
import {NotFoundError} from "../menubuilder/errors";
import {BuildMenu} from "../menubuilder/services/BuildMenu";
import {GetGroceryList} from "../menubuilder/services/GetGroceryList";
import {GetMenu} from "../menubuilder/services/GetMenu";
import {ReplaceDish} from "../menubuilder/services/ReplaceDish";

export class MenuController {
    constructor(
        private buildMenu: BuildMenu,
        private getMenu: GetMenu,
        private replaceDish: ReplaceDish,
        private getGroceryList: GetGroceryList,
    ) {}

    public async build(req: express.Request, res: express.Response): Promise<void> {
        res.status(201).json(await this.buildMenu.execute());
    }

    public async get(req: express.Request, res: express.Response): Promise<void> {
        const menu = await this.getMenu.execute();
        if (!menu) {
            throw new NotFoundError("there is no menu for the current week");
        }
        res.json(menu);
    }

    public async replace(req: express.Request, res: express.Response): Promise<void> {
        res.json(await this.replaceDish.execute(req.params.slot));
    }

    public async groceries(req: express.Request, res: express.Response): Promise<void> {
        res.json(await this.getGroceryList.execute());
    }
}
