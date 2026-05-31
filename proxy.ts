import { auth } from "@/lib/autenticacion";
import { Rol } from "@/app/generated/prisma/client";

const RUTAS_PUBLICAS = new Set<string>(["/iniciar-sesion"]);
const PREFIJOS_SOLO_ADMINISTRADOR = ["/configuracion", "/usuarios"];
const PREFIJOS_BLOQUEADOS_VENDEDOR = ["/proveedores", "/reportes"];

export const proxy = auth((req) => {
  const { pathname } = req.nextUrl;

  if (RUTAS_PUBLICAS.has(pathname)) return;

  if (!req.auth) {
    const urlLogin = new URL("/iniciar-sesion", req.nextUrl.origin);
    urlLogin.searchParams.set("redirigirA", pathname);
    return Response.redirect(urlLogin);
  }

  const rol = req.auth.user?.rol;

  const requiereAdmin = PREFIJOS_SOLO_ADMINISTRADOR.some((p) => pathname.startsWith(p));
  if (requiereAdmin && rol !== Rol.ADMINISTRADOR) {
    return Response.redirect(new URL("/inventario", req.nextUrl.origin));
  }

  const bloqueadoVendedor = PREFIJOS_BLOQUEADOS_VENDEDOR.some((p) => pathname.startsWith(p));
  if (bloqueadoVendedor && rol === Rol.VENDEDOR) {
    return Response.redirect(new URL("/inventario", req.nextUrl.origin));
  }
});

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico).*)"],
};
