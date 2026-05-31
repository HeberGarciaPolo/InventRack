<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# InvenTrack

Dashboard de gestión de inventarios: productos, control de stock, movimientos (entradas / salidas), usuarios/roles y reportes. El scope detallado y los módulos planeados viven en `Especificaciones.md` — consúltalo antes de proponer trabajo nuevo.

## Stack

Next.js 16.2.6 (App Router, Turbopack) · React 19.2.4 · TypeScript 5 (estricto) · Tailwind CSS 4 (`@tailwindcss/postcss`) · Prisma 7.8 sobre PostgreSQL · Auth.js v5 (beta) con `@auth/prisma-adapter` · `bcryptjs` para hash de contraseñas.

## Idioma — obligatorio español

Identificadores, nombres de archivos y carpetas, comentarios, metadatos (`title`, `description`), strings de UI y rutas user-facing van en español (ej. `/iniciar-sesion`). No anglicizar nombres de directorios (`componentes/`, `servicios/`).

## Mapa de carpetas

- `app/` — rutas (App Router). Layouts y páginas en español.
- `componentes/` — componentes UI reutilizables (no `components/`).
- `servicios/` — capa de acceso a datos / lógica de negocio sobre Prisma.
- `lib/` — configuración compartida (cliente Prisma, Auth).
- `prisma/` — schema y migraciones.
- `public/` — activos estáticos.

## Next.js 16 — cambios disruptivos

Estas APIs cambiaron respecto a v15 y no las refleja el training data. Antes de escribir código que toque cualquiera, lee `node_modules/next/dist/docs/`:

- **`middleware.ts` está deprecado a favor de `proxy.ts`** (runtime `nodejs`).
- **`cookies()`, `headers()`, `params` y `searchParams` son async** — devuelven `Promise<>`, siempre `await`.
- **Turbopack es el bundler por defecto** (no requiere `--turbo`).

## Prisma 7 — diferencias respecto a versiones previas

- **Cliente generado fuera de `node_modules`**: `prisma/schema.prisma` declara `output = "../app/generated/prisma"` y la carpeta está en `.gitignore`. Importa siempre desde `@/app/generated/prisma/client`, **nunca** desde `@prisma/client`. Por eso `npx prisma generate` es obligatorio tras clonar.
- **`DATABASE_URL` vive en `prisma.config.ts`**, no en el bloque `datasource` de `schema.prisma`. El schema deja el `url` sin definir a propósito (cambio de Prisma 7).
- **Adaptador `@prisma/adapter-pg`**: `lib/prisma.ts` instancia `PrismaClient` con `PrismaPg` y mantiene un singleton en `globalThis.prismaGlobal` para evitar conexiones duplicadas en dev (HMR). La primera línea `import "dotenv/config"` carga `.env` para contextos fuera de Next.js (scripts, Prisma CLI); en runtime de Next es redundante pero inofensiva — **no quitar**.

## Auth.js v5

- `lib/autenticacion.ts` exporta `handlers`, `auth`, `signIn`, `signOut` desde la fábrica `NextAuth(...)`. La ruta catch-all `app/api/auth/[...nextauth]/route.ts` solo re-exporta `handlers.GET` y `handlers.POST`.
- **Para leer la sesión** en Server Components / Route Handlers / Server Actions: `import { auth } from "@/lib/autenticacion"` y `const session = await auth()`. **No existe `getServerSession()`** en v5.
- **Estrategia de sesión**: `jwt` (no DB-session), pero igual usa `PrismaAdapter` para persistir `User`/`Account`/`VerificationToken`. La tabla `Session` del schema queda preparada por si se cambia la estrategia.
- **Provider Credentials** configurado con `bcryptjs` contra `prisma.user.passwordHash`; callbacks `jwt`/`session` propagan `id` y `rol` (enum `Rol` del schema). Tipado vía module augmentation en `types/next-auth.d.ts` (`Session.user.rol` y `JWT.rol` tipados como `Rol`).
- Protección de rutas en `proxy.ts` (raíz): redirige no autenticados a `/iniciar-sesion?redirigirA=<ruta>`; `/configuracion/*` requiere `rol === ADMINISTRADOR` (redirige a `/inventario` si no).
- Página de login custom: `pages.signIn = "/iniciar-sesion"` (la ruta aún no existe en `app/`).

## Configuración del workspace

- `next.config.ts` fija `turbopack.root: import.meta.dirname` para anclar la raíz a `inventrack/`. **No quitar** — sin esto, Next.js detecta el directorio padre como raíz por un lockfile huérfano y rompe la resolución de módulos.
- Path alias: `@/*` → raíz del proyecto (`tsconfig.json`).
- ESLint v9 flat config combina `eslint-config-next/core-web-vitals` + `eslint-config-next/typescript`.
