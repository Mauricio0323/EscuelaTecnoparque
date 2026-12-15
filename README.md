# EscuelaTecnoparque

Aplicación web para gestionar usuarios, personas, tareas y pruebas de la escuela de habilidades.

Esta copia se desarrolla de forma independiente a partir del proyecto [Eshade](https://github.com/amjaramillog/Eshade).

## Requisitos

- Node.js 22 o superior y npm.
- MongoDB en ejecución en `mongodb://localhost/Escuela`.

## Ejecutar localmente

En una terminal, configura e inicia el servidor:

```powershell
cd Back
npm ci
Copy-Item .env.example .env
node -e "console.log(require('node:crypto').randomBytes(32).toString('hex'))"
```

Copia la clave generada en `TOKEN_SECRET` dentro de `Back/.env` y ejecuta:

```powershell
npm run dev
```

En otra terminal, desde la raíz del proyecto, inicia la interfaz:

```powershell
cd Front
npm ci
npm run dev
```

La interfaz se abre en `http://localhost:5173` y consume la API en `http://localhost:5000/api`.

## Compilar la interfaz

```powershell
cd Front
npm run build
```

## Archivos locales

Git excluye las dependencias, los archivos `.env`, las compilaciones, los respaldos y las exportaciones `Escuela.*.json`. Los datos existentes permanecen en la copia local. Cada instalación debe configurar su propia base de datos y clave de autenticación.
