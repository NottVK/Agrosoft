import { MigrationInterface, QueryRunner } from "typeorm";

export class InitSchema1782244295865 implements MigrationInterface {
    name = 'InitSchema1782244295865'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE "rol" ("id_rol" SERIAL NOT NULL, "nombre_rol" character varying NOT NULL, "descripcion" character varying NOT NULL, "estado" character varying NOT NULL DEFAULT 'active', CONSTRAINT "PK_0b42a30072d57ccfad9949218da" PRIMARY KEY ("id_rol"))`);
        await queryRunner.query(`CREATE TABLE "usuario" ("id_usuario" SERIAL NOT NULL, "nombre" character varying(100) NOT NULL, "correo" character varying NOT NULL, "contraseña" character varying NOT NULL, "estado" character varying NOT NULL DEFAULT 'active', "telefono" character varying(20), "id_rol" integer NOT NULL, CONSTRAINT "UQ_349ecb64acc4355db443ca17cbd" UNIQUE ("correo"), CONSTRAINT "PK_dd52716c2652e0e23c15530c695" PRIMARY KEY ("id_usuario"))`);
        await queryRunner.query(`CREATE TABLE "cultivo_real" ("id" SERIAL NOT NULL, "start_date" date NOT NULL, "area" double precision NOT NULL, "status" character varying NOT NULL DEFAULT 'activo', "id_usuario" integer NOT NULL, CONSTRAINT "PK_f732ef1dc79c54a9699029247c1" PRIMARY KEY ("id"))`);
        await queryRunner.query(`ALTER TABLE "usuario" ADD CONSTRAINT "FK_3628e9894c4b014d61a01cb21dd" FOREIGN KEY ("id_rol") REFERENCES "rol"("id_rol") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "cultivo_real" ADD CONSTRAINT "FK_fb3cc44bc9ee40fb2f645e2550e" FOREIGN KEY ("id_usuario") REFERENCES "usuario"("id_usuario") ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "cultivo_real" DROP CONSTRAINT "FK_fb3cc44bc9ee40fb2f645e2550e"`);
        await queryRunner.query(`ALTER TABLE "usuario" DROP CONSTRAINT "FK_3628e9894c4b014d61a01cb21dd"`);
        await queryRunner.query(`DROP TABLE "cultivo_real"`);
        await queryRunner.query(`DROP TABLE "usuario"`);
        await queryRunner.query(`DROP TABLE "rol"`);
    }

}
