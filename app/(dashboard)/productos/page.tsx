import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Productos — InvenTrack",
};

export default function PaginaProductos() {
  return (
    <div className="flex flex-col gap-6">
      <header>
        <h1 className="text-3xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
          Productos
        </h1>
        <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
          Catálogo de productos. Crear, editar y dar de baja artículos del inventario.
        </p>
      </header>
      <div className="rounded-2xl bg-white p-8 shadow-sm ring-1 ring-zinc-200 dark:bg-zinc-900 dark:ring-zinc-800">
        <p className="text-sm text-zinc-500 dark:text-zinc-400">
          Próximamente: tabla con búsqueda, filtros por categoría y proveedor, y formulario de alta.
        </p>
      </div>
    </div>
  );
}
