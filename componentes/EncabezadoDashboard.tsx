"use client";

import { usePathname } from "next/navigation";
import { Menu } from "lucide-react";
import { useMenuMovil } from "./ProveedorMenuMovil";

const TITULOS: Record<string, string> = {
  "/inventario": "Panel de inventario",
  "/productos": "Productos",
  "/categorias": "Categorías",
  "/proveedores": "Proveedores",
  "/movimientos": "Movimientos",
  "/reportes": "Reportes",
  "/usuarios": "Usuarios",
  "/usuarios/nuevo": "Nuevo usuario",
  "/configuracion": "Configuración",
};

function resolverTitulo(ruta: string): string {
  if (TITULOS[ruta]) return TITULOS[ruta];
  const coincidencia = Object.entries(TITULOS).find(([prefijo]) =>
    ruta.startsWith(`${prefijo}/`),
  );
  return coincidencia?.[1] ?? "Panel";
}

export function EncabezadoDashboard() {
  const ruta = usePathname();
  const { abrir } = useMenuMovil();
  const titulo = resolverTitulo(ruta);

  return (
    <header className="sticky top-0 z-20 flex h-16 items-center gap-3 border-b border-slate-800 bg-slate-950/80 px-4 backdrop-blur md:px-8">
      <button
        type="button"
        onClick={abrir}
        className="rounded-lg p-2 text-slate-300 transition-all hover:bg-slate-800 hover:text-slate-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500/40 md:hidden"
        aria-label="Abrir menú de navegación"
      >
        <Menu className="h-5 w-5" aria-hidden="true" />
      </button>
      <h1 className="truncate text-base font-semibold tracking-tight text-slate-100 md:text-lg">
        {titulo}
      </h1>
    </header>
  );
}
