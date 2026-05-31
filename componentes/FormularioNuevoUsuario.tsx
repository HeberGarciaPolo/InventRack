"use client";

import { useActionState, useState } from "react";
import { crearUsuarioAccion, type EstadoNuevoUsuario } from "@/app/(dashboard)/usuarios/acciones";
import { Rol } from "@/app/generated/prisma/enums";
import { CampoPassword } from "@/componentes/CampoPassword";

const ETIQUETAS_INPUT = "text-sm font-medium text-slate-300";
const CLASES_INPUT =
  "rounded-lg bg-slate-950 px-3.5 py-2.5 text-slate-100 outline-none ring-1 ring-slate-700 transition-all placeholder:text-slate-500 focus:ring-2 focus:ring-emerald-500";

export function FormularioNuevoUsuario() {
  const [estado, accion, enviando] = useActionState<EstadoNuevoUsuario, FormData>(
    crearUsuarioAccion,
    null,
  );

  // Tras una acción con error, React 19 hace form.reset() al defaultValue actual.
  // Para <input> esto funciona (React actualiza defaultValue en cada render).
  // Para <select> el atributo `selected` se fija solo en el mount inicial, así
  // que necesitamos remontarlo con una key que cambie por intento de envío.
  const valoresPrevios = estado?.ok === false ? estado.valores : null;

  const [intento, setIntento] = useState(0);
  const [estadoPrevio, setEstadoPrevio] = useState<EstadoNuevoUsuario>(null);
  if (estado !== estadoPrevio) {
    setEstadoPrevio(estado);
    setIntento((n) => n + 1);
  }

  return (
    <form action={accion} className="flex flex-col gap-5" noValidate>
      <div className="flex flex-col gap-2">
        <label htmlFor="nombre" className={ETIQUETAS_INPUT}>
          Nombre completo
        </label>
        <input
          id="nombre"
          name="nombre"
          type="text"
          autoComplete="name"
          required
          defaultValue={valoresPrevios?.nombre ?? ""}
          className={CLASES_INPUT}
          placeholder="Ej. Ana López"
        />
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="email" className={ETIQUETAS_INPUT}>
          Correo electrónico
        </label>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          required
          defaultValue={valoresPrevios?.email ?? ""}
          className={CLASES_INPUT}
          placeholder="usuario@empresa.com"
        />
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="password" className={ETIQUETAS_INPUT}>
          Contraseña temporal
        </label>
        <CampoPassword
          id="password"
          name="password"
          autoComplete="new-password"
          required
          minLength={8}
          defaultValue=""
          placeholder="Mínimo 8 caracteres"
        />
        <p className="text-xs text-slate-400">
          Por seguridad, debes reingresarla si hay un error. El usuario podrá cambiarla después.
        </p>
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="rol" className={ETIQUETAS_INPUT}>
          Rol
        </label>
        <select
          key={`rol-${intento}`}
          id="rol"
          name="rol"
          required
          defaultValue={valoresPrevios?.rol ?? Rol.VENDEDOR}
          className={CLASES_INPUT}
        >
          <option value={Rol.ADMINISTRADOR}>Administrador — acceso total</option>
          <option value={Rol.ALMACENERO}>Almacenero — gestión de stock</option>
          <option value={Rol.VENDEDOR}>Vendedor — lectura y ventas</option>
        </select>
      </div>

      {estado?.ok === false ? (
        <p
          role="alert"
          className="rounded-lg bg-rose-500/10 px-3 py-2 text-sm text-rose-300 ring-1 ring-rose-500/30"
        >
          {estado.error}
        </p>
      ) : null}

      {estado?.ok === true ? (
        <p
          role="status"
          className="rounded-lg bg-emerald-500/10 px-3 py-2 text-sm text-emerald-300 ring-1 ring-emerald-500/30"
        >
          {estado.mensaje}
        </p>
      ) : null}

      <button
        type="submit"
        disabled={enviando}
        className="mt-2 rounded-lg bg-emerald-500 px-4 py-2.5 text-sm font-semibold text-slate-950 shadow-sm transition-all hover:bg-emerald-400 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-300 disabled:cursor-not-allowed disabled:bg-emerald-700 disabled:text-slate-100"
      >
        {enviando ? "Creando…" : "Crear usuario"}
      </button>
    </form>
  );
}
