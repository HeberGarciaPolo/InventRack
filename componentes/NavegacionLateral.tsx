import {
  ArrowRightLeft,
  BarChart3,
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
import {
  NavegacionLateralCliente,
  type EnlaceVisible,
} from "./NavegacionLateralCliente";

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
  const enlaces: EnlaceVisible[] = ENLACES.filter(
    (e) => !e.rolesPermitidos || e.rolesPermitidos.includes(rolActual),
  ).map(({ href, etiqueta, Icono }) => ({
    href,
    etiqueta,
    icono: <Icono className="h-5 w-5" aria-hidden="true" />,
  }));

  const nombreUsuario = usuario.name ?? usuario.email ?? "Usuario";
  const inicialUsuario = (nombreUsuario.trim()[0] ?? "U").toUpperCase();

  return (
    <NavegacionLateralCliente
      enlaces={enlaces}
      nombreUsuario={nombreUsuario}
      etiquetaRol={ETIQUETAS_ROL[rolActual]}
      inicialUsuario={inicialUsuario}
    />
  );
}
