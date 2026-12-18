import {MigrationInterface, QueryRunner} from "typeorm";

export class AddYearToMenus1797604796727 implements MigrationInterface {

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query("ALTER TABLE menus ADD COLUMN IF NOT EXISTS year INT;");
        await queryRunner.query("UPDATE menus SET year = EXTRACT(ISOYEAR FROM createdAt) WHERE year IS NULL;");
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query("ALTER TABLE menus DROP COLUMN IF EXISTS year;");
    }

}
