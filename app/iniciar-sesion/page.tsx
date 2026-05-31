import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { Package } from "lucide-react";
import { auth } from "@/lib/autenticacion";
import { FormularioInicioSesion } from "@/componentes/FormularioInicioSesion";

export const metadata: Metadata = {
  title: "Iniciar sesión — InvenTrack",
  description: "Acceso al panel de gestión de inventarios.",
};

type Props = {
  searchParams: Promise<{ redirigirA?: string }>;
};

export default async function PaginaInicioSesion({ searchParams }: Props) {
  const sesion = await auth();
  if (sesion) {
    redirect("/inventario");
  }

  const { redirigirA } = await searchParams;
  const destinoSeguro = redirigirA?.startsWith("/") ? redirigirA : undefined;

  return (
    <main className="flex flex-1 items-center justify-center bg-slate-950 px-4 py-12">
      <div className="w-full max-w-md">
        <div className="mb-8 flex flex-col items-center text-center">
          <span
            aria-hidden="true"
            className="mb-4 grid h-12 w-12 place-items-center rounded-xl bg-emerald-500/10 text-emerald-400 ring-1 ring-inset ring-emerald-500/30"
          >
            <Package className="h-6 w-6" />
          </span>
          <h1 className="text-3xl font-semibold tracking-tight text-slate-50">
            InvenTrack
          </h1>
          <p className="mt-2 text-sm text-slate-400">
            Ingresa tus credenciales para acceder al panel.
          </p>
        </div>

        <div className="rounded-2xl bg-slate-900 p-8 shadow-xl ring-1 ring-slate-800">
          <FormularioInicioSesion redirigirA={destinoSeguro} />
        </div>
      </div>
    </main>
  );
}
