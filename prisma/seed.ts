import "dotenv/config";
import { hash } from "bcryptjs";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient, Rol } from "../app/generated/prisma/client";

const cadenaConexion = process.env.DATABASE_URL;
if (!cadenaConexion) {
  throw new Error("Falta DATABASE_URL en el entorno (.env).");
}

const adapter = new PrismaPg({ connectionString: cadenaConexion });
const prisma = new PrismaClient({ adapter });

const USUARIOS_SEMILLA = [
  {
    email: "admin@inventrack.local",
    nombre: "Administrador Demo",
    password: "admin1234",
    rol: Rol.ADMINISTRADOR,
  },
  {
    email: "almacenero@inventrack.local",
    nombre: "Almacenero Demo",
    password: "almacen1234",
    rol: Rol.ALMACENERO,
  },
  {
    email: "vendedor@inventrack.local",
    nombre: "Vendedor Demo",
    password: "vendedor1234",
    rol: Rol.VENDEDOR,
  },
] as const;

async function main() {
  console.log("Sembrando usuarios de prueba…\n");

  for (const u of USUARIOS_SEMILLA) {
    const passwordHash = await hash(u.password, 12);
    const usuario = await prisma.user.upsert({
      where: { email: u.email },
      create: {
        email: u.email,
        name: u.nombre,
        passwordHash,
        rol: u.rol,
      },
      update: {
        name: u.nombre,
        passwordHash,
        rol: u.rol,
      },
      select: { email: true, rol: true, createdAt: true, updatedAt: true },
    });
    const accion =
      usuario.createdAt.getTime() === usuario.updatedAt.getTime() ? "creado" : "actualizado";
    console.log(
      `  ✓ ${usuario.email.padEnd(32)} ${usuario.rol.padEnd(15)} (${accion})`,
    );
  }
  console.log("\nListo. Contraseñas: admin1234 / almacen1234 / vendedor1234");
}

main()
  .catch((err) => {
    console.error("Error al sembrar:", err);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
