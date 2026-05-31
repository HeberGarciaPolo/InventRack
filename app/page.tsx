import { redirect } from "next/navigation";
import { auth } from "@/lib/autenticacion";

export default async function PaginaRaiz() {
  const sesion = await auth();
  redirect(sesion ? "/inventario" : "/iniciar-sesion");
}
