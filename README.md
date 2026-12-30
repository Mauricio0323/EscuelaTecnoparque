# EscuelaTecnoparque

Aplicación local con React/Vite, Express y MongoDB para gestionar empresas, empleados y pruebas de habilidades.

## Inicio rápido

Instala una vez **Node.js 22 o superior** (incluye npm) y **MongoDB Community**. MongoDB debe estar en ejecución en `127.0.0.1:27017`. La primera ejecución necesita Internet para descargar las dependencias.

Descarga o clona el repositorio y abre dos terminales en la carpeta del proyecto.

**Terminal 1 — API:**

```powershell
cd Back
npm run dev
```

**Terminal 2 — interfaz:**

```powershell
cd Front
npm run dev
```

No necesitas ejecutar `npm install`, copiar archivos `.env` ni generar claves manualmente. `npm run dev` prepara el entorno antes de iniciar cada servidor:

- Instala las dependencias cuando faltan o cambia el archivo de bloqueo después de una preparación anterior.
- Crea `Back/.env` y `Front/.env` desde las plantillas versionadas si todavía no existen.
- Genera una clave JWT aleatoria para cada instalación, sin compartirla en Git.
- Crea la cuenta de prueba al conectar a MongoDB, si ese correo no existe.

Abre **http://localhost:5173/login** e ingresa con:

| Campo | Valor de prueba local |
| --- | --- |
| Correo | `admin@local.test` |
| Contraseña | `AdminLocal123!` |

Mantén las dos terminales abiertas. Para detener los servidores, presiona Ctrl+C en cada una. El comando es `npm run dev`.

## Configuración local

Los valores compartidos se mantienen en `Back/.env.example` y `Front/.env.example`. Los `.env` reales se generan en cada computadora y no se suben a Git. La preparación conserva la configuración existente y solo genera `TOKEN_SECRET` si falta o está vacío.

| Variable del backend | Valor local |
| --- | --- |
| `NODE_ENV` | `development` |
| `HOST` | `localhost` |
| `PORT` | `5000` |
| `MONGO_URI` | `mongodb://127.0.0.1:27017/Escuela` |
| `FRONTEND_URL` | `http://localhost:5173` |
| `TOKEN_SECRET` | Generado automáticamente |
| `BOOTSTRAP_ADMIN_EMAIL` | `admin@local.test` |
| `BOOTSTRAP_ADMIN_USERNAME` | `admin` |
| `BOOTSTRAP_ADMIN_PASSWORD` | `AdminLocal123!` |

La interfaz usa `VITE_API_URL=http://localhost:5000/api`, incluyendo `/api`. Si cambias el puerto del backend, cambia también esta URL. Reinicia los servidores después de editar variables.

La cuenta compartida es exclusiva de desarrollo con MongoDB local. La API escucha en localhost. `npm run dev` rechaza configuraciones de producción; para otros entornos configura las variables explícitamente y usa `npm start` en Back. Las credenciales compartidas de prueba se rechazan en producción o con MongoDB remoto.

## Usuarios existentes

El arranque nunca cambia la contraseña ni el rol de un usuario existente. Si ya tienes `admin@test.com`, esa cuenta sigue conservando su contraseña; la cuenta de prueba `admin@local.test` es independiente. Cambiar `BOOTSTRAP_ADMIN_PASSWORD` no restablece contraseñas en MongoDB.

Si ya existía `admin@local.test` con otra contraseña, debes usar esa contraseña o configurar otro correo inicial. Si no quieres crear una cuenta inicial, deja vacíos `BOOTSTRAP_ADMIN_EMAIL` y `BOOTSTRAP_ADMIN_PASSWORD`.

La creación manual de empleados continúa usando el documento como contraseña inicial. Los respaldos de datos no se importan automáticamente.

## Cargar el catálogo de profesiones

Carga este catálogo para que los reportes de evaluación puedan mostrar profesiones recomendadas. Con MongoDB activo y el backend preparado mediante `npm run dev`, abre otra terminal en la raíz del proyecto y ejecuta lo siguiente.

```powershell
cd Back
node src/libs/seed.js
```

Si ya estás en `Back`, ejecuta solo `node src/libs/seed.js`. La carga termina con el mensaje `Datos de profesiones insertados exitosamente.`

**Importante.** El comando reemplaza todas las profesiones del catálogo en la base configurada en `Back/.env`. Úsalo para inicializar un catálogo vacío.

## Problemas frecuentes

- **MongoDB no responde:** comprueba que esté instalado y en ejecución. En Windows: `Get-Service MongoDB`.
- **Puerto 5000 o 5173 ocupado:** detén la otra copia con Ctrl+C antes de arrancar otra. Vite mantiene el 5173 para coincidir con CORS.
- **La instalación falla:** comprueba Internet y vuelve a ejecutar `npm run dev`. Puedes reinstalar manualmente con `npm ci` dentro de Back o Front.
- **Usas otra carpeta:** abre esta copia de EscuelaTecnoparque y entra a localhost:5173.

## Verificación

```powershell
npm --prefix Back test
npm --prefix Front test
npm --prefix Front run lint
npm --prefix Front run build
```

Las pruebas comprueban la preparación local, la creación inicial sin sobrescrituras, los filtros de acceso y que el navegador no guarde contraseñas. No modifican MongoDB.

## Archivos para Git

Se versionan el código, las plantillas `.env.example`, los scripts de preparación y los archivos `package-lock.json`. Se excluyen los `.env` reales, dependencias, compilaciones, logs y respaldos con datos personales. Las variables `VITE_*` llegan al navegador y no deben contener secretos.
