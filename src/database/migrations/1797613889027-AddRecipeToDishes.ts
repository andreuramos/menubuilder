import {MigrationInterface, QueryRunner} from "typeorm";

export class AddRecipeToDishes1797613889027 implements MigrationInterface {

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query("ALTER TABLE dishes ADD COLUMN IF NOT EXISTS recipe TEXT NOT NULL DEFAULT '';");
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query("ALTER TABLE dishes DROP COLUMN IF EXISTS recipe;");
    }

}
