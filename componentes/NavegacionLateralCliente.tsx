"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, type ReactNode } from "react";
import { LogOut, Package, X } from "lucide-react";
import { useMenuMovil } from "./ProveedorMenuMovil";
import { cerrarSesion } from "@/app/(dashboard)/acciones";

export type EnlaceVisible = {
  href: string;
  etiqueta: string;
  icono: ReactNode;
};

type Props = {
  enlaces: readonly EnlaceVisible[];
  nombreUsuario: string;
  etiquetaRol: string;
  inicialUsuario: string;
};

export function NavegacionLateralCliente({
  enlaces,
  nombreUsuario,
  etiquetaRol,
  inicialUsuario,
}: Props) {
  const ruta = usePathname();
  const { abierto, cerrar } = useMenuMovil();

  useEffect(() => {
    cerrar();
  }, [ruta, cerrar]);

  return (
    <>
      <div
        onClick={cerrar}
        aria-hidden="true"
        className={`fixed inset-0 z-30 bg-slate-950/70 backdrop-blur-sm transition-opacity md:hidden ${
          abierto ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      />
      <aside
        aria-label="Navegación principal"
        className={`fixed inset-y-0 left-0 z-40 flex w-64 shrink-0 flex-col border-r border-slate-800 bg-slate-900 transition-transform duration-200 ease-out md:relative md:translate-x-0 ${
          abierto ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between border-b border-slate-800 px-6 py-5">
          <Link href="/inventario" className="flex items-center gap-2.5">
            <span
              aria-hidden="true"
              className="grid h-9 w-9 place-items-center rounded-lg bg-emerald-500/10 text-emerald-400 ring-1 ring-inset ring-emerald-500/30"
            >
              <Package className="h-5 w-5" />
            </span>
            <span className="text-base font-semibold tracking-tight text-slate-50">
              InvenTrack
            </span>
          </Link>
          <button
            type="button"
            onClick={cerrar}
            className="rounded-lg p-1.5 text-slate-400 transition-all hover:bg-slate-800 hover:text-slate-100 md:hidden"
            aria-label="Cerrar menú"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto px-3 py-4">
          <ul className="flex flex-col gap-1">
            {enlaces.map(({ href, etiqueta, icono }) => {
              const activa = ruta === href || ruta.startsWith(`${href}/`);
              return (
                <li key={href}>
                  <Link
                    href={href}
                    aria-current={activa ? "page" : undefined}
                    className={`flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-all ${
                      activa
                        ? "bg-slate-800 text-emerald-400"
                        : "text-slate-300 hover:bg-slate-800 hover:text-slate-50"
                    }`}
                  >
                    <span className="shrink-0" aria-hidden="true">
                      {icono}
                    </span>
                    {etiqueta}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="border-t border-slate-800 p-3">
          <div className="flex items-center gap-3 rounded-lg px-2 py-2">
            <span
              aria-hidden="true"
              className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-slate-800 text-sm font-semibold text-emerald-400"
            >
              {inicialUsuario}
            </span>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-semibold text-slate-100">
                {nombreUsuario}
              </p>
              <p className="truncate text-xs text-slate-400">{etiquetaRol}</p>
            </div>
          </div>
          <form action={cerrarSesion} className="mt-1">
            <button
              type="submit"
              className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-slate-300 transition-all hover:bg-rose-500/10 hover:text-rose-400 focus:outline-none focus-visible:ring-2 focus-visible:ring-rose-500/40"
            >
              <LogOut className="h-5 w-5 shrink-0" aria-hidden="true" />
              Cerrar sesión
            </button>
          </form>
        </div>
      </aside>
    </>
  );
}
