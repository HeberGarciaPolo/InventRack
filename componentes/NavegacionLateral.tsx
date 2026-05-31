import Link from "next/link";
import {
  ArrowRightLeft,
  BarChart3,
  LogOut,
  Package,
  Settings,
  ShoppingBag,
  Tags,
  Truck,
  Users,
  type LucideIcon,
} from "lucide-react";
import { auth } from "@/lib/autenticacion";
import { Rol } from "@/app/generated/prisma/enums";
import { cerrarSesion } from "@/app/(dashboard)/acciones";

type EnlaceNav = {
  href: string;
  etiqueta: string;
  Icono: LucideIcon;
  rolesPermitidos?: readonly Rol[];
};

const ENLACES: readonly EnlaceNav[] = [
  { href: "/inventario", etiqueta: "Inventario", Icono: Package },
  { href: "/productos", etiqueta: "Productos", Icono: ShoppingBag },
  { href: "/categorias", etiqueta: "Categorías", Icono: Tags },
  {
    href: "/proveedores",
    etiqueta: "Proveedores",
    Icono: Truck,
    rolesPermitidos: [Rol.ADMINISTRADOR, Rol.ALMACENERO],
  },
  { href: "/movimientos", etiqueta: "Movimientos", Icono: ArrowRightLeft },
  {
    href: "/reportes",
    etiqueta: "Reportes",
    Icono: BarChart3,
    rolesPermitidos: [Rol.ADMINISTRADOR, Rol.ALMACENERO],
  },
  {
    href: "/usuarios/nuevo",
    etiqueta: "Usuarios",
    Icono: Users,
    rolesPermitidos: [Rol.ADMINISTRADOR],
  },
  {
    href: "/configuracion",
    etiqueta: "Configuración",
    Icono: Settings,
    rolesPermitidos: [Rol.ADMINISTRADOR],
  },
];

const ETIQUETAS_ROL: Record<Rol, string> = {
  ADMINISTRADOR: "Administrador",
  ALMACENERO: "Almacenero",
  VENDEDOR: "Vendedor",
};

export async function NavegacionLateral() {
  const sesion = await auth();
  const usuario = sesion?.user;
  if (!usuario) return null;

  const rolActual = usuario.rol;
  const enlacesVisibles = ENLACES.filter(
    (e) => !e.rolesPermitidos || e.rolesPermitidos.includes(rolActual),
  );

  return (
    <aside className="flex w-64 shrink-0 flex-col border-r border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900">
      <div className="border-b border-zinc-200 px-6 py-5 dark:border-zinc-800">
        <p className="text-xs font-semibold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
          InvenTrack
        </p>
        <p className="mt-3 truncate text-sm font-semibold text-zinc-900 dark:text-zinc-50">
          {usuario.name ?? usuario.email}
        </p>
        <p className="mt-0.5 text-xs text-zinc-500 dark:text-zinc-400">
          {ETIQUETAS_ROL[rolActual]}
        </p>
      </div>

      <nav className="flex-1 overflow-y-auto px-3 py-4">
        <ul className="flex flex-col gap-1">
          {enlacesVisibles.map(({ href, etiqueta, Icono }) => (
            <li key={href}>
              <Link
                href={href}
                className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-zinc-700 transition hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800 dark:hover:text-zinc-50"
              >
                <Icono className="h-5 w-5 shrink-0" aria-hidden="true" />
                {etiqueta}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <form
        action={cerrarSesion}
        className="border-t border-zinc-200 p-3 dark:border-zinc-800"
      >
        <button
          type="submit"
          className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-zinc-700 transition hover:bg-red-50 hover:text-red-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-red-400 dark:text-zinc-300 dark:hover:bg-red-950/40 dark:hover:text-red-300"
        >
          <LogOut className="h-5 w-5 shrink-0" aria-hidden="true" />
          Cerrar sesión
        </button>
      </form>
    </aside>
  );
}
