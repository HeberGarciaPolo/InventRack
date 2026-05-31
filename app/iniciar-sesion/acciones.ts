"use server";

import { AuthError } from "next-auth";
import { signIn } from "@/lib/autenticacion";

export type EstadoFormulario = {
  error?: string;
} | null;

export async function iniciarSesion(
  _estadoPrevio: EstadoFormulario,
  formData: FormData,
): Promise<EstadoFormulario> {
  const redirigirA = formData.get("redirigirA");
  const destino = typeof redirigirA === "string" && redirigirA.startsWith("/")
    ? redirigirA
    : "/inventario";

  try {
    await signIn("credentials", {
      email: formData.get("email"),
      password: formData.get("password"),
      redirectTo: destino,
    });
    return null;
  } catch (error) {
    if (error instanceof AuthError) {
      if (error.type === "CredentialsSignin") {
        return { error: "Credenciales inválidas. Verifica tu correo y contraseña." };
      }
      return { error: "No se pudo iniciar sesión. Intenta nuevamente." };
    }
    throw error;
  }
}
