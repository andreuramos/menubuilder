import {MigrationInterface, QueryRunner} from "typeorm";

export class CreateDishIngredientsTable1797605399850 implements MigrationInterface {

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query("CREATE TABLE IF NOT EXISTS dish_ingredients (" +
            "id SERIAL PRIMARY KEY," +
            "dishId INT NOT NULL REFERENCES dishes(id) ON DELETE CASCADE," +
            "name VARCHAR(100) NOT NULL," +
            "quantity NUMERIC(10, 2) NOT NULL," +
            "unit VARCHAR(20) NOT NULL" +
            ");");
        await queryRunner.query("CREATE INDEX IF NOT EXISTS dish_ingredients_dishid_idx ON dish_ingredients (dishId);");
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query("DROP TABLE IF EXISTS dish_ingredients;");
    }

}
