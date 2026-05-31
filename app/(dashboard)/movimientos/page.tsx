import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Movimientos — InvenTrack",
};

export default function PaginaMovimientos() {
  return (
    <div className="flex flex-col gap-6">
      <header>
        <h1 className="text-3xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
          Movimientos
        </h1>
        <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
          Bitácora de entradas y salidas de inventario.
        </p>
      </header>
      <div className="rounded-2xl bg-white p-8 shadow-sm ring-1 ring-zinc-200 dark:bg-zinc-900 dark:ring-zinc-800">
        <p className="text-sm text-zinc-500 dark:text-zinc-400">
          Próximamente: registro de movimientos con producto, cantidad, motivo y usuario responsable.
        </p>
      </div>
    </div>
  );
}
