import { MigrationInterface, QueryRunner } from "typeorm";

export class InitSchema1782255275731 implements MigrationInterface {
    name = 'InitSchema1782255275731'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "incidencia" DROP COLUMN "prioridad"`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "incidencia" ADD "prioridad" character varying`);
    }

}
