import { MigrationInterface, QueryRunner } from "typeorm";

export class Primeramigracion1765344985428 implements MigrationInterface {
    name = 'Primeramigracion1765344985428'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE \`Comunicado\` (\`id\` int NOT NULL AUTO_INCREMENT, \`titulo\` varchar(255) NOT NULL, \`contenido\` text NOT NULL, \`imagenPortada\` varchar(500) NULL, \`archivosAdjuntos\` json NULL, \`autorId\` int NOT NULL, \`fecha_publicacion\` datetime NULL, \`fecha_expiracion\` datetime NULL, \`estado\` enum ('borrador', 'publicado', 'archivado') NOT NULL DEFAULT 'borrador', \`es_visible\` tinyint NOT NULL DEFAULT 1, \`vistas\` int NOT NULL DEFAULT '0', \`createdAt\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6), \`updatedAt\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6), PRIMARY KEY (\`id\`)) ENGINE=InnoDB`);
        await queryRunner.query(`CREATE TABLE \`Dependencia\` (\`id\` int NOT NULL AUTO_INCREMENT, \`nombre\` varchar(255) NOT NULL, PRIMARY KEY (\`id\`)) ENGINE=InnoDB`);
        await queryRunner.query(`CREATE TABLE \`RespuestaDetalle\` (\`id\` int NOT NULL AUTO_INCREMENT, \`respuesta_id\` int NOT NULL, \`pregunta_id\` int NOT NULL, \`opcion_id\` int NULL, \`texto\` text NULL, \`valor_numerico\` decimal(10,2) NULL, PRIMARY KEY (\`id\`)) ENGINE=InnoDB`);
        await queryRunner.query(`CREATE TABLE \`Opcion\` (\`id\` int NOT NULL AUTO_INCREMENT, \`pregunta_id\` int NOT NULL, \`texto\` varchar(255) NOT NULL, \`valor\` varchar(255) NULL, \`orden\` int NOT NULL DEFAULT '0', PRIMARY KEY (\`id\`)) ENGINE=InnoDB`);
        await queryRunner.query(`CREATE TABLE \`Pregunta\` (\`id\` int NOT NULL AUTO_INCREMENT, \`encuesta_id\` int NOT NULL, \`texto\` text NOT NULL, \`tipo\` enum ('abierta', 'opcion', 'numerica') NOT NULL, \`orden\` int NULL DEFAULT '0', PRIMARY KEY (\`id\`)) ENGINE=InnoDB`);
        await queryRunner.query(`CREATE TABLE \`Encuesta\` (\`id\` int NOT NULL AUTO_INCREMENT, \`nombre\` varchar(255) NOT NULL, \`descripcion\` text NULL, \`fecha_creacion\` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP, \`fecha_inicio\` datetime NULL, \`fecha_fin\` datetime NULL, \`esVisible\` tinyint NOT NULL DEFAULT 0, \`estado\` enum ('borrador', 'activa', 'cerrada') NOT NULL DEFAULT 'borrador', PRIMARY KEY (\`id\`)) ENGINE=InnoDB`);
        await queryRunner.query(`CREATE TABLE \`Respuesta\` (\`id\` int NOT NULL AUTO_INCREMENT, \`encuesta_id\` int NOT NULL, \`email\` varchar(255) NOT NULL, \`codigo_estudiante\` varchar(255) NOT NULL, \`escuelaId\` int NOT NULL, \`ciclo\` enum ('I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X') NOT NULL, \`creado_en\` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP, PRIMARY KEY (\`id\`)) ENGINE=InnoDB`);
        await queryRunner.query(`CREATE TABLE \`Escuela\` (\`id\` int NOT NULL AUTO_INCREMENT, \`nombreEscuela\` varchar(255) NOT NULL, PRIMARY KEY (\`id\`)) ENGINE=InnoDB`);
        await queryRunner.query(`CREATE TABLE \`Rol\` (\`id\` int NOT NULL AUTO_INCREMENT, \`nombreRol\` varchar(255) NOT NULL, PRIMARY KEY (\`id\`)) ENGINE=InnoDB`);
        await queryRunner.query(`CREATE TABLE \`Usuario\` (\`id\` int NOT NULL AUTO_INCREMENT, \`nombre\` varchar(255) NOT NULL, \`apellido\` varchar(255) NOT NULL, \`email\` varchar(255) NOT NULL, \`password\` varchar(255) NOT NULL, \`rolId\` int NOT NULL, \`escuelaId\` int NULL, \`dependenciaId\` int NULL, \`currentHashedRefreshToken\` varchar(255) NULL, \`oficina\` varchar(255) NULL, \`esActivo\` tinyint NOT NULL DEFAULT 1, \`createdAt\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6), \`updatedAt\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6), UNIQUE INDEX \`IDX_c2591f33cb2c9e689e241dda91\` (\`email\`), PRIMARY KEY (\`id\`)) ENGINE=InnoDB`);
        await queryRunner.query(`CREATE TABLE \`servicios\` (\`id\` int NOT NULL AUTO_INCREMENT, \`titulo\` varchar(200) NOT NULL, \`descripcion\` text NOT NULL, \`icono\` varchar(50) NOT NULL, \`orden\` int NOT NULL DEFAULT '0', \`esVisible\` tinyint NOT NULL DEFAULT 1, \`createdAt\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6), \`updatedAt\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6), PRIMARY KEY (\`id\`)) ENGINE=InnoDB`);
        await queryRunner.query(`CREATE TABLE \`servicio_detalles\` (\`id\` int NOT NULL AUTO_INCREMENT, \`detalle\` text NOT NULL, \`orden\` int NOT NULL DEFAULT '0', \`servicioId\` int NOT NULL, \`createdAt\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6), \`updatedAt\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6), PRIMARY KEY (\`id\`)) ENGINE=InnoDB`);
        await queryRunner.query(`CREATE TABLE \`producto\` (\`id\` int NOT NULL AUTO_INCREMENT, \`nombre\` varchar(255) NOT NULL, \`descripcion\` text NOT NULL, \`estado\` enum ('Activo', 'En Desarrollo', 'En Mantenimiento', 'Descontinuado') NOT NULL DEFAULT 'Activo', \`version\` varchar(50) NOT NULL DEFAULT 'v1.0.0', \`usuarios\` varchar(100) NOT NULL DEFAULT '', \`icono\` varchar(50) NOT NULL DEFAULT '🚀', \`enlace\` varchar(500) NULL, \`orden\` int NOT NULL DEFAULT '0', \`esVisible\` tinyint NOT NULL DEFAULT 1, \`createdAt\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6), \`updatedAt\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6), PRIMARY KEY (\`id\`)) ENGINE=InnoDB`);
        await queryRunner.query(`CREATE TABLE \`producto_caracteristica\` (\`id\` int NOT NULL AUTO_INCREMENT, \`productoId\` int NOT NULL, \`descripcion\` varchar(500) NOT NULL, \`orden\` int NOT NULL DEFAULT '0', PRIMARY KEY (\`id\`)) ENGINE=InnoDB`);
        await queryRunner.query(`CREATE TABLE \`Vision\` (\`id\` int NOT NULL AUTO_INCREMENT, \`contenido\` text NOT NULL, \`isActive\` tinyint NOT NULL DEFAULT 0, \`createdAt\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6), \`updateAt\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6), PRIMARY KEY (\`id\`)) ENGINE=InnoDB`);
        await queryRunner.query(`CREATE TABLE \`Valor\` (\`id\` int NOT NULL AUTO_INCREMENT, \`titulo\` varchar(255) NOT NULL, \`descripcion\` text NOT NULL, \`icono\` varchar(50) NOT NULL, \`orden\` int NOT NULL DEFAULT '0', \`isVisible\` tinyint NOT NULL DEFAULT 1, \`createdAt\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6), \`uptatedAt\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6), PRIMARY KEY (\`id\`)) ENGINE=InnoDB`);
        await queryRunner.query(`CREATE TABLE \`Mision\` (\`id\` int NOT NULL AUTO_INCREMENT, \`contenido\` text NOT NULL, \`isActive\` tinyint NOT NULL DEFAULT 0, \`createdAt\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6), \`updateAt\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6), PRIMARY KEY (\`id\`)) ENGINE=InnoDB`);
        await queryRunner.query(`CREATE TABLE \`Equipo\` (\`id\` int NOT NULL AUTO_INCREMENT, \`nombre\` varchar(255) NOT NULL, \`cargo\` varchar(255) NOT NULL, \`email\` varchar(255) NOT NULL, \`orden\` int NOT NULL DEFAULT '0', \`esVisible\` tinyint NOT NULL DEFAULT 1, \`createdAt\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6), \`uptatedAt\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6), UNIQUE INDEX \`IDX_bd140fd15ea8659aa2de627325\` (\`email\`), PRIMARY KEY (\`id\`)) ENGINE=InnoDB`);
        await queryRunner.query(`CREATE TABLE \`Horario\` (\`id\` int NOT NULL AUTO_INCREMENT, \`nombre\` varchar(100) NOT NULL, \`archivo_pdf\` varchar(255) NULL, \`esVisible\` tinyint NOT NULL DEFAULT 1, \`createdAt\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6), \`updatedAt\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6), PRIMARY KEY (\`id\`)) ENGINE=InnoDB`);
        await queryRunner.query(`CREATE TABLE \`HomeHero\` (\`id\` int NOT NULL AUTO_INCREMENT, \`titulo\` varchar(255) NOT NULL, \`subtitulo\` varchar(255) NULL, \`imagenFondo\` varchar(500) NULL, \`esVisible\` tinyint NOT NULL DEFAULT 1, \`updatedAt\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6), PRIMARY KEY (\`id\`)) ENGINE=InnoDB`);
        await queryRunner.query(`CREATE TABLE \`DocumentoGestion\` (\`id\` int NOT NULL AUTO_INCREMENT, \`nombreDoc\` varchar(255) NOT NULL, \`descripcion\` text NOT NULL, \`archivo_pdf\` varchar(255) NULL, \`orden\` int NOT NULL DEFAULT '0', \`es_activo\` tinyint NOT NULL DEFAULT 1, \`createdAt\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6), \`updatedAt\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6), PRIMARY KEY (\`id\`)) ENGINE=InnoDB`);
        await queryRunner.query(`ALTER TABLE \`Comunicado\` ADD CONSTRAINT \`FK_0e1f10cae159256a9039d074b39\` FOREIGN KEY (\`autorId\`) REFERENCES \`Usuario\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE \`RespuestaDetalle\` ADD CONSTRAINT \`FK_70e076ff002f5964cb554555a12\` FOREIGN KEY (\`respuesta_id\`) REFERENCES \`Respuesta\`(\`id\`) ON DELETE CASCADE ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE \`RespuestaDetalle\` ADD CONSTRAINT \`FK_3bebc56bbfde2f6bcd730b074ed\` FOREIGN KEY (\`pregunta_id\`) REFERENCES \`Pregunta\`(\`id\`) ON DELETE CASCADE ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE \`RespuestaDetalle\` ADD CONSTRAINT \`FK_69cde11f775a8e0be9912ee855d\` FOREIGN KEY (\`opcion_id\`) REFERENCES \`Opcion\`(\`id\`) ON DELETE CASCADE ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE \`Opcion\` ADD CONSTRAINT \`FK_e62db8b5d87814d6dd23d14618d\` FOREIGN KEY (\`pregunta_id\`) REFERENCES \`Pregunta\`(\`id\`) ON DELETE CASCADE ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE \`Pregunta\` ADD CONSTRAINT \`FK_2e124ce3fd6758ba2ea671f9eb7\` FOREIGN KEY (\`encuesta_id\`) REFERENCES \`Encuesta\`(\`id\`) ON DELETE CASCADE ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE \`Respuesta\` ADD CONSTRAINT \`FK_b287c5e395f214106e927ffe25f\` FOREIGN KEY (\`encuesta_id\`) REFERENCES \`Encuesta\`(\`id\`) ON DELETE CASCADE ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE \`Respuesta\` ADD CONSTRAINT \`FK_aafc528e02f392e31e86535cf21\` FOREIGN KEY (\`escuelaId\`) REFERENCES \`Escuela\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE \`Usuario\` ADD CONSTRAINT \`FK_b8cc605ad7d6283b8503c5e8bf0\` FOREIGN KEY (\`rolId\`) REFERENCES \`Rol\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE \`Usuario\` ADD CONSTRAINT \`FK_a75efde721527d231c431e52f82\` FOREIGN KEY (\`escuelaId\`) REFERENCES \`Escuela\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE \`Usuario\` ADD CONSTRAINT \`FK_691ad9a4ef12ca941783f350724\` FOREIGN KEY (\`dependenciaId\`) REFERENCES \`Dependencia\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE \`servicio_detalles\` ADD CONSTRAINT \`FK_fdd5b1b17310aa18649338a0f58\` FOREIGN KEY (\`servicioId\`) REFERENCES \`servicios\`(\`id\`) ON DELETE CASCADE ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE \`producto_caracteristica\` ADD CONSTRAINT \`FK_b7cb939daf315f70553e291af92\` FOREIGN KEY (\`productoId\`) REFERENCES \`producto\`(\`id\`) ON DELETE CASCADE ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE \`producto_caracteristica\` DROP FOREIGN KEY \`FK_b7cb939daf315f70553e291af92\``);
        await queryRunner.query(`ALTER TABLE \`servicio_detalles\` DROP FOREIGN KEY \`FK_fdd5b1b17310aa18649338a0f58\``);
        await queryRunner.query(`ALTER TABLE \`Usuario\` DROP FOREIGN KEY \`FK_691ad9a4ef12ca941783f350724\``);
        await queryRunner.query(`ALTER TABLE \`Usuario\` DROP FOREIGN KEY \`FK_a75efde721527d231c431e52f82\``);
        await queryRunner.query(`ALTER TABLE \`Usuario\` DROP FOREIGN KEY \`FK_b8cc605ad7d6283b8503c5e8bf0\``);
        await queryRunner.query(`ALTER TABLE \`Respuesta\` DROP FOREIGN KEY \`FK_aafc528e02f392e31e86535cf21\``);
        await queryRunner.query(`ALTER TABLE \`Respuesta\` DROP FOREIGN KEY \`FK_b287c5e395f214106e927ffe25f\``);
        await queryRunner.query(`ALTER TABLE \`Pregunta\` DROP FOREIGN KEY \`FK_2e124ce3fd6758ba2ea671f9eb7\``);
        await queryRunner.query(`ALTER TABLE \`Opcion\` DROP FOREIGN KEY \`FK_e62db8b5d87814d6dd23d14618d\``);
        await queryRunner.query(`ALTER TABLE \`RespuestaDetalle\` DROP FOREIGN KEY \`FK_69cde11f775a8e0be9912ee855d\``);
        await queryRunner.query(`ALTER TABLE \`RespuestaDetalle\` DROP FOREIGN KEY \`FK_3bebc56bbfde2f6bcd730b074ed\``);
        await queryRunner.query(`ALTER TABLE \`RespuestaDetalle\` DROP FOREIGN KEY \`FK_70e076ff002f5964cb554555a12\``);
        await queryRunner.query(`ALTER TABLE \`Comunicado\` DROP FOREIGN KEY \`FK_0e1f10cae159256a9039d074b39\``);
        await queryRunner.query(`DROP TABLE \`DocumentoGestion\``);
        await queryRunner.query(`DROP TABLE \`HomeHero\``);
        await queryRunner.query(`DROP TABLE \`Horario\``);
        await queryRunner.query(`DROP INDEX \`IDX_bd140fd15ea8659aa2de627325\` ON \`Equipo\``);
        await queryRunner.query(`DROP TABLE \`Equipo\``);
        await queryRunner.query(`DROP TABLE \`Mision\``);
        await queryRunner.query(`DROP TABLE \`Valor\``);
        await queryRunner.query(`DROP TABLE \`Vision\``);
        await queryRunner.query(`DROP TABLE \`producto_caracteristica\``);
        await queryRunner.query(`DROP TABLE \`producto\``);
        await queryRunner.query(`DROP TABLE \`servicio_detalles\``);
        await queryRunner.query(`DROP TABLE \`servicios\``);
        await queryRunner.query(`DROP INDEX \`IDX_c2591f33cb2c9e689e241dda91\` ON \`Usuario\``);
        await queryRunner.query(`DROP TABLE \`Usuario\``);
        await queryRunner.query(`DROP TABLE \`Rol\``);
        await queryRunner.query(`DROP TABLE \`Escuela\``);
        await queryRunner.query(`DROP TABLE \`Respuesta\``);
        await queryRunner.query(`DROP TABLE \`Encuesta\``);
        await queryRunner.query(`DROP TABLE \`Pregunta\``);
        await queryRunner.query(`DROP TABLE \`Opcion\``);
        await queryRunner.query(`DROP TABLE \`RespuestaDetalle\``);
        await queryRunner.query(`DROP TABLE \`Dependencia\``);
        await queryRunner.query(`DROP TABLE \`Comunicado\``);
    }

}
