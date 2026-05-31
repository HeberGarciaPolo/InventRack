import "dotenv/config";
import { hash } from "bcryptjs";
import { randomUUID } from "node:crypto";
import pg from "pg";

const { Pool } = pg;

const email = (process.env.ADMIN_EMAIL ?? process.argv[2] ?? "").trim().toLowerCase();
const password = process.env.ADMIN_PASSWORD ?? process.argv[3] ?? "";
const nombre = process.env.ADMIN_NAME ?? process.argv[4] ?? "Administrador";

if (!email || !password) {
  console.error("Uso:");
  console.error("  node scripts/seed-admin.mjs <email> <password> [nombre]");
  console.error("  ADMIN_EMAIL=... ADMIN_PASSWORD=... [ADMIN_NAME=...] node scripts/seed-admin.mjs");
  process.exit(1);
}

if (password.length < 8) {
  console.error("La contraseña debe tener al menos 8 caracteres.");
  process.exit(1);
}

if (!process.env.DATABASE_URL) {
  console.error("Falta DATABASE_URL en el entorno (.env).");
  process.exit(1);
}

const pool = new Pool({ connectionString: process.env.DATABASE_URL });

try {
  const passwordHash = await hash(password, 12);
  const id = randomUUID();

  const { rows } = await pool.query({
    text: `
      INSERT INTO "User" (id, email, name, "passwordHash", rol, "createdAt", "updatedAt")
      VALUES ($1, $2, $3, $4, $5::"Rol", NOW(), NOW())
      ON CONFLICT (email) DO UPDATE SET
        name           = COALESCE("User".name, EXCLUDED.name),
        "passwordHash" = EXCLUDED."passwordHash",
        rol            = EXCLUDED.rol,
        "updatedAt"    = NOW()
      RETURNING id, email, name, rol, "createdAt" = "updatedAt" AS creado_nuevo;
    `,
    values: [id, email, nombre, passwordHash, "ADMINISTRADOR"],
  });

  const u = rows[0];
  const accion = u.creado_nuevo ? "creado" : "actualizado";
  console.log(`Administrador ${accion}:`);
  console.log(`  id:    ${u.id}`);
  console.log(`  email: ${u.email}`);
  console.log(`  name:  ${u.name}`);
  console.log(`  rol:   ${u.rol}`);
} catch (err) {
  console.error("Error al sembrar el administrador:", err.message);
  process.exit(1);
} finally {
  await pool.end();
}
