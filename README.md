# EscuelaTecnoparque

Aplicación web para gestionar usuarios, personas, tareas y pruebas de la escuela de habilidades.

Esta copia se desarrolla de forma independiente a partir del proyecto [Eshade](https://github.com/amjaramillog/Eshade).

## Requisitos

- Node.js 22 o superior y npm.
- MongoDB en ejecución en `mongodb://127.0.0.1:27017/Escuela`.

## Ejecutar localmente

En una terminal, configura e inicia el servidor:

```powershell
cd Back
npm ci
if (!(Test-Path .env)) { Copy-Item .env.example .env }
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

Abre `http://localhost:5173/login` para ingresar con el correo de un usuario de la colección `users`. Las contraseñas se guardan con bcrypt: no existe una contraseña de administrador fija en el código.

### Variables de entorno

En `Back/.env` configura:

| Variable | Valor local |
| --- | --- |
| `TOKEN_SECRET` | Una clave privada generada con el comando anterior |
| `MONGODB_URI` | `mongodb://127.0.0.1:27017/Escuela` |
| `PORT` | `5000` |
| `CLIENT_ORIGIN` | `http://localhost:5173` |

La interfaz usa `http://localhost:5000/api` por defecto. Para cambiarlo, copia `Front/.env.example` a `Front/.env` y ajusta `VITE_API_URL`. Reinicia los servidores después de cambiar variables. Si cambias el puerto de la API, actualiza también esta URL. Vite usa el puerto 5173 y avisa si está ocupado para evitar un cambio silencioso de origen que impida iniciar sesión.

Si MongoDB no responde, la API termina con un mensaje de error. En Windows puedes comprobar el servicio con `Get-Service MongoDB` e iniciarlo con `Start-Service MongoDB` desde una terminal con los permisos necesarios. Usa `localhost` al abrir la interfaz para que coincida con `CLIENT_ORIGIN`.

Los archivos `Escuela.*.json` son respaldos; el arranque no los importa ni sobrescribe la base local existente.

## Compilar la interfaz

```powershell
cd Front
npm run build
```

## Archivos locales

Git excluye las dependencias, los archivos `.env`, las compilaciones, los respaldos y las exportaciones `Escuela.*.json`. Los datos existentes permanecen en la copia local. Cada instalación debe configurar su propia base de datos y clave de autenticación.
