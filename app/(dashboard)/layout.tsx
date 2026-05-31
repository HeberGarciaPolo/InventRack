import { NavegacionLateral } from "@/componentes/NavegacionLateral";
import { EncabezadoDashboard } from "@/componentes/EncabezadoDashboard";
import { ProveedorMenuMovil } from "@/componentes/ProveedorMenuMovil";

export default function LayoutDashboard({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ProveedorMenuMovil>
      <div className="flex min-h-svh flex-1 bg-slate-950 text-slate-100">
        <NavegacionLateral />
        <div className="flex min-w-0 flex-1 flex-col">
          <EncabezadoDashboard />
          <main className="flex-1 overflow-y-auto p-4 md:p-8">{children}</main>
        </div>
      </div>
    </ProveedorMenuMovil>
  );
}
