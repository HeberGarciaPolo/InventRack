"use server";

import { revalidatePath } from "next/cache";
import { auth } from "@/lib/autenticacion";
import { crearUsuario, EmailDuplicadoError } from "@/servicios/usuarios";
import { Rol } from "@/app/generated/prisma/client";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const ROLES_VALIDOS = new Set<string>([Rol.ADMINISTRADOR, Rol.ALMACENERO, Rol.VENDEDOR]);

export type ValoresFormularioUsuario = {
  nombre: string;
  email: string;
  rol: Rol;
};

export type EstadoNuevoUsuario =
  | { ok: true; mensaje: string }
  | { ok: false; error: string; valores: ValoresFormularioUsuario }
  | null;

export async function crearUsuarioAccion(
  _estadoPrevio: EstadoNuevoUsuario,
  formData: FormData,
): Promise<EstadoNuevoUsuario> {
  const sesion = await auth();

  const email = String(formData.get("email") ?? "").trim().toLowerCase();
  const password = String(formData.get("password") ?? "");
  const nombre = String(formData.get("nombre") ?? "").trim();
  const rolRaw = String(formData.get("rol") ?? "");
  const rol = (ROLES_VALIDOS.has(rolRaw) ? rolRaw : Rol.VENDEDOR) as Rol;
  const valores: ValoresFormularioUsuario = { nombre, email, rol };

  if (sesion?.user?.rol !== Rol.ADMINISTRADOR) {
    return { ok: false, error: "No tienes permisos para crear usuarios.", valores };
  }

  if (!nombre) return { ok: false, error: "El nombre es obligatorio.", valores };
  if (!EMAIL_REGEX.test(email)) return { ok: false, error: "Correo electrónico no válido.", valores };
  if (password.length < 8) return { ok: false, error: "La contraseña debe tener al menos 8 caracteres.", valores };
  if (!ROLES_VALIDOS.has(rolRaw)) return { ok: false, error: "Rol no válido.", valores };

  try {
    const usuario = await crearUsuario({ email, password, nombre, rol });
    revalidatePath("/usuarios");
    return { ok: true, mensaje: `Usuario "${usuario.email}" creado con rol ${usuario.rol}.` };
  } catch (err) {
    if (err instanceof EmailDuplicadoError) {
      return { ok: false, error: err.message, valores };
    }
    console.error("[crearUsuarioAccion]", err);
    return { ok: false, error: "Error al crear el usuario. Intenta nuevamente.", valores };
  }
}
