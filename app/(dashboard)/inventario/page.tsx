import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Panel de inventario — InvenTrack",
};

export default function PaginaInventario() {
  return (
    <div className="flex flex-col gap-2">
      <h2 className="text-2xl font-semibold tracking-tight text-slate-50">
        Resumen general
      </h2>
      <p className="text-sm text-slate-400">
        Stock disponible, movimientos recientes y productos con alerta de inventario mínimo.
      </p>
    </div>
  );
}
