# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

## Comandos

- `npm run dev` — servidor de desarrollo (Next.js 16 + Turbopack)
- `npm run build` — build de producción
- `npm run start` — sirve el build
- `npm run lint` — ESLint v9 (flat config en `eslint.config.mjs`)
- `npx prisma generate` — regenera el cliente en `app/generated/prisma/` (correr tras cambios en `prisma/schema.prisma`)
- `npx prisma migrate dev --name <nombre>` — crea y aplica una migración en desarrollo
- `npx prisma studio` — UI para inspeccionar la BD
# Reglas de Estilo y UI para InvenTrack

## 🎨 Sistema de Diseño
- **Tema Principal:** Modo Oscuro (Dark Mode) por defecto y que el usuario pueda cambiar de modo.
- **Paleta de Colores:** - Fondo: Slate 950 (#020617)
  - Primario (Acciones): Emerald 500 (#10b981) - Transmite éxito/stock positivo.
  - Alertas/Bajo Stock: Rose 500 (#f43f5e).
  - Bordes y Separadores: Slate 800.
- **Iconografía:** Usar siempre `lucide-react`.

## 🛠️ Reglas de Componentes (Tailwind)
- **Botones:** Bordes redondeados `rounded-lg`, efectos hover suaves `transition-all`.
- **Tablas:** Estilo minimalista, filas con hover effect, encabezados en Slate 900.
- **Sidebar:** Ancho fijo de `w-64`, fondo ligeramente más claro que el principal (`Slate 900`).

## Convenciones de Código
- Todo el código (JSX, variables, funciones) debe estar en ESPAÑOL.
- Ejemplo: `const listaProductos = ...` en lugar de `const productList = ...`.

**Setup tras clonar**: `npm install` y luego `npx prisma generate` — sin esto el código no compila, porque el cliente Prisma se genera en `app/generated/prisma/` y esa carpeta está en `.gitignore`. No hay framework de tests configurado.
