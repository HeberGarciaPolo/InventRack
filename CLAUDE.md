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

**Setup tras clonar**: `npm install` y luego `npx prisma generate` — sin esto el código no compila, porque el cliente Prisma se genera en `app/generated/prisma/` y esa carpeta está en `.gitignore`. No hay framework de tests configurado.
