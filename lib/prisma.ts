import "dotenv/config";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "@/app/generated/prisma/client";

declare global {
  var prismaGlobal: PrismaClient | undefined;
}

function crearPrisma(): PrismaClient {
  const cadenaConexion = process.env.DATABASE_URL;
  if (!cadenaConexion) {
    throw new Error("Falta la variable de entorno DATABASE_URL");
  }
  const adapter = new PrismaPg({ connectionString: cadenaConexion });
  return new PrismaClient({ adapter });
}

export const prisma = globalThis.prismaGlobal ?? crearPrisma();

if (process.env.NODE_ENV !== "production") {
  globalThis.prismaGlobal = prisma;
}
