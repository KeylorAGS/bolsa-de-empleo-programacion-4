CREATE DATABASE IF NOT EXISTS bolsaempleo
    CHARACTER SET utf8mb4
    COLLATE utf8mb4_unicode_ci;

USE bolsaempleo;

SET FOREIGN_KEY_CHECKS = 0;

CREATE TABLE IF NOT EXISTS administradores (
    identificacion VARCHAR(20)  NOT NULL PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    clave VARCHAR(255) NOT NULL
);

CREATE TABLE IF NOT EXISTS empresas (
    correo VARCHAR(100) NOT NULL PRIMARY KEY,
    nombre VARCHAR(150) NOT NULL,
    localizacion VARCHAR(200),
    telefono VARCHAR(20),
    descripcion VARCHAR(500),
    clave VARCHAR(255),
    aprobada TINYINT(1) DEFAULT 0
);

CREATE TABLE IF NOT EXISTS oferentes (
    identificacion VARCHAR(20) NOT NULL PRIMARY KEY,
    nombre VARCHAR(50) NOT NULL,
    primer_apellido VARCHAR(50) NOT NULL,
    nacionalidad VARCHAR(60),
    telefono VARCHAR(20),
    correo VARCHAR(100) NOT NULL UNIQUE,
    lugar_residencia VARCHAR(200),
    clave VARCHAR(255),
    aprobado TINYINT(1) DEFAULT 0,
    curriculo_pdf VARCHAR(100)
);

CREATE TABLE IF NOT EXISTS caracteristicas (
    id BIGINT NOT NULL AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    padre_id BIGINT,
    CONSTRAINT fk_caract_padre FOREIGN KEY (padre_id) REFERENCES caracteristicas(id)
);

CREATE TABLE IF NOT EXISTS puestos (
    id BIGINT NOT NULL AUTO_INCREMENT PRIMARY KEY,
    descripcion VARCHAR(300) NOT NULL,
    salario DOUBLE NOT NULL,
    publico TINYINT(1) DEFAULT 1,
    activo TINYINT(1) DEFAULT 1,
    fecha_registro DATETIME DEFAULT CURRENT_TIMESTAMP,
    empresa_correo VARCHAR(100) NOT NULL,
    CONSTRAINT fk_puesto_empresa FOREIGN KEY (empresa_correo) REFERENCES empresas(correo)
);

CREATE TABLE IF NOT EXISTS requisitos_puesto (
    id  BIGINT NOT NULL AUTO_INCREMENT PRIMARY KEY,
    puesto_id BIGINT NOT NULL,
    caracteristica_id BIGINT NOT NULL,
    nivel_requerido INT NOT NULL,
    CONSTRAINT fk_req_puesto FOREIGN KEY (puesto_id) REFERENCES puestos(id),
    CONSTRAINT fk_req_caract FOREIGN KEY (caracteristica_id) REFERENCES caracteristicas(id)
);

CREATE TABLE IF NOT EXISTS habilidades (
    id BIGINT NOT NULL AUTO_INCREMENT PRIMARY KEY,
    oferente_id VARCHAR(20) NOT NULL,
    caracteristica_id BIGINT NOT NULL,
    nivel INT NOT NULL,
    CONSTRAINT fk_hab_oferente FOREIGN KEY (oferente_id) REFERENCES oferentes(identificacion),
    CONSTRAINT fk_hab_caract FOREIGN KEY (caracteristica_id) REFERENCES caracteristicas(id)
);

SET FOREIGN_KEY_CHECKS = 1;

-- Admin: clave=111
INSERT IGNORE INTO administradores (identificacion, nombre, clave) VALUES
    ('admin', 'Administrador','$2a$12$UafqQkd9TVJxw9W4HoQ1eePssHEW6IPlX9VeKHWvMfiEeHGgsdOGO');

INSERT IGNORE INTO caracteristicas (id, nombre, padre_id) VALUES
    (1,  'Lenguajes de programación', NULL),
    (2,  'C#',         1),
    (3,  'Java',       1),
    (4,  'Kotlin',     1),
    (5,  'Python',     1),
    (6,  'Tecnologías Web', NULL),
    (7,  'HTML',       6),
    (8,  'CSS',        6),
    (9,  'JavaScript', 6),
    (10, 'React',      6),
    (11, 'Bases de Datos', NULL),
    (12, 'MySQL',      11),
    (13, 'Oracle',     11),
    (14, 'PostgreSQL', 11),
    (15, 'Ciberseguridad', NULL),
    (16, 'Testing',    NULL),
    (17, 'JUnit',      16),
    (18, 'Assertions', 17),
    (19, 'Test cases', 17),
    (20, 'Modelado',   NULL),
    (21, 'Frameworks Backend', NULL),
    (22, 'Spring Boot', 21),
    (23, 'Node.js',   21);
