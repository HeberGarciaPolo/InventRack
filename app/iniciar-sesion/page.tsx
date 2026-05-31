import type { Metadata } from "next";
import { FormularioInicioSesion } from "@/componentes/FormularioInicioSesion";

export const metadata: Metadata = {
  title: "Iniciar sesión — InvenTrack",
  description: "Acceso al panel de gestión de inventarios.",
};

type Props = {
  searchParams: Promise<{ redirigirA?: string }>;
};

export default async function PaginaInicioSesion({ searchParams }: Props) {
  const { redirigirA } = await searchParams;
  const destinoSeguro = redirigirA?.startsWith("/") ? redirigirA : undefined;

  return (
    <main className="flex flex-1 items-center justify-center bg-zinc-50 px-4 py-12 dark:bg-zinc-950">
      <div className="w-full max-w-md">
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
            InvenTrack
          </h1>
          <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
            Ingresa tus credenciales para acceder al panel.
          </p>
        </div>

        <div className="rounded-2xl bg-white p-8 shadow-sm ring-1 ring-zinc-200 dark:bg-zinc-900 dark:ring-zinc-800">
          <FormularioInicioSesion redirigirA={destinoSeguro} />
        </div>
      </div>
    </main>
  );
}
