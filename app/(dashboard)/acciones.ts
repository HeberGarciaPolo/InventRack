"use server";

import { signOut } from "@/lib/autenticacion";

export async function cerrarSesion() {
  await signOut({ redirectTo: "/iniciar-sesion" });
}
