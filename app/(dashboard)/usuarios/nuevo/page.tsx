import type { Metadata } from "next";
import { FormularioNuevoUsuario } from "@/componentes/FormularioNuevoUsuario";

export const metadata: Metadata = {
  title: "Nuevo usuario — InvenTrack",
  description: "Crear un nuevo usuario del sistema con rol asignado.",
};

export default function PaginaNuevoUsuario() {
  return (
    <div className="mx-auto w-full max-w-xl">
      <div className="mb-8">
        <h1 className="text-3xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
          Nuevo usuario
        </h1>
        <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
          Crea una cuenta y asigna el rol según las responsabilidades del usuario.
        </p>
      </div>

      <div className="rounded-2xl bg-white p-8 shadow-sm ring-1 ring-zinc-200 dark:bg-zinc-900 dark:ring-zinc-800">
        <FormularioNuevoUsuario />
      </div>
    </div>
  );
}
