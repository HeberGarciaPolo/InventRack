import { hash } from "bcryptjs";
import { prisma } from "@/lib/prisma";
import type { Rol } from "@/app/generated/prisma/client";

export type DatosNuevoUsuario = {
  email: string;
  password: string;
  nombre: string;
  rol: Rol;
};

export class EmailDuplicadoError extends Error {
  constructor() {
    super("Ya existe un usuario con ese correo.");
    this.name = "EmailDuplicadoError";
  }
}

export async function crearUsuario(datos: DatosNuevoUsuario) {
  const passwordHash = await hash(datos.password, 12);
  try {
    return await prisma.user.create({
      data: {
        email: datos.email.trim().toLowerCase(),
        name: datos.nombre.trim(),
        passwordHash,
        rol: datos.rol,
      },
      select: { id: true, email: true, name: true, rol: true, createdAt: true },
    });
  } catch (err) {
    if (err instanceof Error && "code" in err && (err as { code?: string }).code === "P2002") {
      throw new EmailDuplicadoError();
    }
    throw err;
  }
}
