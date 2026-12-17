# EscuelaTecnoparque

Aplicación con React/Vite, Express y MongoDB para gestionar usuarios, empresas, empleados y pruebas de habilidades.

## Ejecutar en local

Requisitos: Node.js 22 o superior, npm y MongoDB en ejecución. Abre esta carpeta del proyecto, no otra copia de Eshade.

En la primera terminal, desde la raíz:

```powershell
cd Back
npm ci
if (!(Test-Path .env)) { Copy-Item .env.example .env }
node -e "console.log(require('node:crypto').randomBytes(32).toString('hex'))"
```

Copia la clave generada en `TOKEN_SECRET` dentro de `Back/.env`. Las demás variables para local son:

```dotenv
NODE_ENV=development
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/Escuela
FRONTEND_URL=http://localhost:5173
```

Después inicia la API:

```powershell
npm run dev
```

En una segunda terminal, desde la raíz:

```powershell
cd Front
npm ci
if (!(Test-Path .env)) { Copy-Item .env.example .env }
npm run dev
```

`Front/.env` debe contener `VITE_API_URL=http://localhost:5000/api`, incluyendo `/api`. Abre [el ingreso](http://localhost:5173/login). Mantén ambas terminales abiertas. Reinicia los servidores al cambiar variables.

Vite conserva el puerto 5173 para que coincida con CORS. Si está ocupado, detén la otra interfaz con Ctrl+C. Si cambias el puerto de la API, actualiza tanto `PORT` como `VITE_API_URL`. En Windows puedes comprobar MongoDB con `Get-Service MongoDB`.

## Administrador inicial

La creación automática es opcional y se configura solo en `Back/.env`:

```dotenv
BOOTSTRAP_ADMIN_EMAIL=
BOOTSTRAP_ADMIN_USERNAME=admin
BOOTSTRAP_ADMIN_PASSWORD=
```

Para una base nueva, completa el correo y una contraseña propia de al menos 12 caracteres (máximo 72 bytes) y arranca la API. Se guarda un hash bcrypt. Luego puedes vaciar el correo y la contraseña de bootstrap.

Si el correo ya existe, el arranque conserva su contraseña. Cambiar `BOOTSTRAP_ADMIN_PASSWORD` no restablece usuarios existentes. Si ambos campos están vacíos, no se crea ningún administrador. No hay credenciales fijas de administrador en el código.

La versión recibida creaba automáticamente un administrador con una contraseña fija. Ese comportamiento fue sustituido por las variables anteriores. El registro de consultores exige una contraseña explícita. El flujo existente de creación manual de empleados continúa usando el número de documento como contraseña inicial; debe revisarse antes de usarlo con datos reales.

## Verificación

```powershell
npm --prefix Back test
npm --prefix Front test
npm --prefix Front run lint
npm --prefix Front run build
```

Las pruebas no modifican MongoDB. Comprueban la creación inicial sin sobrescrituras, la obligatoriedad del secreto, los filtros de acceso y que el navegador no guarde contraseñas.

## Archivos para Git

Se versionan el código, los `package-lock.json` y las plantillas `.env.example`. `.gitignore` excluye los `.env` reales, dependencias, compilaciones, logs, configuración del editor y los respaldos `Escuela.*.json` que contienen datos personales y hashes de contraseñas.

Los respaldos permanecen en tu carpeta, pero el arranque no los importa. `.backups/` contiene copias privadas de la configuración anterior. Las variables `VITE_*` son públicas: nunca pongas allí contraseñas, claves JWT ni secretos. La opción de recordar ingreso guarda únicamente el correo.

El script `Back/src/libs/seed.js` reemplaza el catálogo de profesiones existente; no forma parte del arranque local.
