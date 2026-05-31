# Especificación de InvenTrack

## Propósito
Sistema de gestión de inventarios (Dashboard) que permitirá administrar productos, controlar stock, registrar movimientos (entradas y salidas), gestionar usuarios y generar reportes.

## Estado
Inicialización manual completada. Stack base instalado y estructura de carpetas creada.

## Stack
- **Next.js 16.2.6** (App Router)
- **React 19.2.4**
- **TypeScript 5**
- **Tailwind CSS 4**
- **Prisma 7** (ORM)
- **PostgreSQL** (base de datos)
- **NextAuth.js v5 / Auth.js** (autenticación) con `@auth/prisma-adapter`
- **bcryptjs** (hash de contraseñas)

## Idioma obligatorio
**ESPAÑOL** (Nombres de archivos, variables, tablas, columnas y comentarios).
## 🗄️ Arquitectura de Datos (Prisma)

### Entidades y Campos:
1. **Categoria**
   - `id`: Int (Autoincremental)
   - `nombre`: String (Único)
   - *Relación:* Uno a muchos con Producto.

2. **Proveedor**
   - `id`: Int (Autoincremental)
   - `nombreContacto`: String
   - `telefono`: String
   - `correo`: String
   - *Relación:* Uno a muchos con Producto.

3. **Producto**
   - `id`: Int (Autoincremental)
   - `nombre`: String
   - `descripcion`: String?
   - `precio`: Decimal
   - `stockActual`: Int
   - `stockMinimo`: Int
   - `creadoEn`: DateTime (Now)
   - *Relaciones:* Pertenece a una Categoria y a un Proveedor.

## 🔐 Seguridad y Roles
- **Sistema:** Auth.js con adaptador de Prisma.
- **Roles de Usuario:**
  - `ADMINISTRADOR`: Acceso total (CRUD de productos, usuarios y reportes).
  - `ALMACENERO`: Puede editar stock y ver inventario. No elimina productos.
  - `VENDEDOR`: Solo lectura de productos y registro de ventas.

## Mapa de carpetas
- `app/` — Rutas (layouts y páginas en español)  (ej: `app/inventario/page.tsx`).
- `componentes/` — Componentes UI reutilizables (Botones, Tablas, Formularios).
- `lib/` — Configuración compartida (cliente Prisma, configuración Auth).
- `servicios/` — Lógica de acceso a base de datos (capa de servicios).
- `prisma/` — Esquema y migraciones de Prisma.
- `public/` — Activos estáticos.

## Convenciones
- Alias TypeScript `@/*` apunta a la raíz del proyecto (ver `tsconfig.json`).
- **Next.js 16 tiene cambios breaking** respecto a v15. Consultar `node_modules/next/dist/docs/` antes de escribir código nuevo. En particular:
  - `middleware.ts` está deprecado a favor de `proxy.ts` (runtime `nodejs`).
  - `cookies()`, `headers()`, `params` y `searchParams` son ahora asincronos (`Promise<>`).
  - Turbopack es el bundler por defecto.

## Próximos pasos
Módulos a desarrollar:
- Productos (CRUD).
- Categorías y proveedores.
- Control de stock y movimientos (entradas / salidas).
- Usuarios y roles.
- Reportes básicos.
