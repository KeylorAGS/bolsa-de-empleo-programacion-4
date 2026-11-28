# Bolsa de Empleo

Aplicación web de bolsa de empleo: las **empresas** publican puestos, los **oferentes** registran sus habilidades y currículo, y un **administrador** aprueba cuentas, gestiona el catálogo de características y genera reportes en PDF.

> **Proyecto académico** — Curso **Programación IV** (Universidad Nacional de Costa Rica, UNA). Proyecto II.

## Funcionalidades

- **Público:** búsqueda de puestos por características (jerárquicas), últimos puestos publicados y registro de empresas y oferentes.
- **Empresa:** publicar y activar/desactivar puestos, definir su visibilidad pública, ver candidatos que coinciden con los requisitos y consultar el detalle y currículo de cada oferente.
- **Oferente:** administrar habilidades por nivel, subir su currículo en PDF y ver puestos afines.
- **Administrador:** aprobar empresas y oferentes, mantener el árbol de características y descargar reportes en PDF.
- Autenticación con **JWT** y rutas protegidas por rol (`EMPRESA`, `OFERENTE`, `ADM`).

## Tecnologías

| Capa | Stack |
|---|---|
| Backend | Java 22 · Spring Boot 3.3 · Spring Security + OAuth2 Resource Server (JWT/Nimbus) · Spring Data JPA · Bean Validation · iText (PDF) |
| Frontend | React 18 · Vite 5 · React Router 7 |
| Base de datos | MySQL 8 |

## Estructura

```
├── backend/    API REST (Spring Boot, puerto 8080) y script bolsaempleo.sql
├── fronted/    SPA en React (Vite, puerto 5173)
└── uploads/    Currículos subidos (no se versionan)
```

## Cómo ejecutarlo

### Requisitos
- JDK 22+ · Node.js 18+ · MySQL 8+

### 1. Base de datos
```bash
mysql -u <usuario> -p < backend/bolsaempleo.sql
```
(Crea la base `bolsaempleo`, las tablas, el árbol de características y un administrador de ejemplo.)

### 2. Backend
Las credenciales se leen de variables de entorno (con valores por defecto solo para desarrollo local):

| Variable | Por defecto | Descripción |
|---|---|---|
| `DB_HOST` | `localhost` | Host de MySQL |
| `DB_PORT` | `3306` | Puerto de MySQL |
| `DB_NAME` | `bolsaempleo` | Nombre de la base |
| `DB_USER` | `root` | Usuario |
| `DB_PASSWORD` | `root` | Contraseña |
| `JWT_SECRET` | *(valor de desarrollo)* | Clave de firma JWT, mínimo 32 caracteres. **Cámbiala fuera de desarrollo.** |

```bash
cd backend
export DB_USER=mi_usuario DB_PASSWORD=mi_password JWT_SECRET="una-clave-larga-y-aleatoria-de-32+-caracteres"
./mvnw spring-boot:run        # en Windows: mvnw.cmd spring-boot:run
```
La API queda en `http://localhost:8080/api`.

### 3. Frontend
```bash
cd fronted
npm install
npm run dev
```
Abrir `http://localhost:5173` (Vite redirige `/api` al backend).

### Acceso de administrador (demo)
Usuario `admin` — la clave de ejemplo está indicada en `backend/bolsaempleo.sql`. Cámbiala si despliegas el proyecto.

## Endpoints principales

| Prefijo | Descripción |
|---|---|
| `POST /api/auth/login` | Inicio de sesión (devuelve JWT) |
| `/api/puestos/*`, `/api/caracteristicas/*`, `/api/registro/*` | Consultas y registro públicos |
| `/api/empresa/*` | Puestos y candidatos de la empresa |
| `/api/oferente/*` | Habilidades y currículo del oferente |
| `/api/admin/*` | Aprobaciones, características y reportes |

## Autor

Dave Navarro Madrigal
Keilor Vargas Segura
Keneth Jara Herrera
