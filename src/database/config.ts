import {ConnectionOptions} from "typeorm";
import {Dishes} from "../menubuilder/external/entities/Dishes";
import {DishIngredients} from "../menubuilder/external/entities/DishIngredients";
import {DishesMenus} from "../menubuilder/external/entities/DishesMenus";
import {Menus} from "../menubuilder/external/entities/Menus";

export function databaseConfig(): ConnectionOptions {
    return {
        type: "postgres",
        host: process.env.DB_HOST || "localhost",
        port: parseInt(process.env.DB_PORT || "5432", 10),
        username: process.env.DB_USER || "menubuilder",
        password: process.env.DB_PASSWORD || "menubuilder",
        database: process.env.DB_NAME || "menubuilder",
        entities: [Dishes, Menus, DishesMenus, DishIngredients],
        migrationsTableName: "typeorm_migrations",
        migrations: [__dirname + "/migrations/*.js"],
        migrationsRun: true,
    };
}
