import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Panel de inventario — InvenTrack",
};

export default function PaginaInventario() {
  return (
    <div className="flex flex-col gap-2">
      <h1 className="text-3xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
        Panel de inventario
      </h1>
      <p className="text-sm text-zinc-600 dark:text-zinc-400">
        Resumen de stock, movimientos recientes y productos con alerta de inventario mínimo.
      </p>
    </div>
  );
}
