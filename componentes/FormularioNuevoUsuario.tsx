"use client";

import { useActionState, useState } from "react";
import { crearUsuarioAccion, type EstadoNuevoUsuario } from "@/app/(dashboard)/usuarios/acciones";
import { Rol } from "@/app/generated/prisma/enums";
import { CampoPassword } from "@/componentes/CampoPassword";

const ETIQUETAS_INPUT = "text-sm font-medium text-zinc-700 dark:text-zinc-300";
const CLASES_INPUT =
  "rounded-lg bg-white px-3.5 py-2.5 text-zinc-900 outline-none ring-1 ring-zinc-300 transition focus:ring-2 focus:ring-indigo-500 dark:bg-zinc-900 dark:text-zinc-100 dark:ring-zinc-700";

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
        <p className="text-xs text-zinc-500 dark:text-zinc-400">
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
          className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700 ring-1 ring-red-200 dark:bg-red-950/50 dark:text-red-300 dark:ring-red-900"
        >
          {estado.error}
        </p>
      ) : null}

      {estado?.ok === true ? (
        <p
          role="status"
          className="rounded-lg bg-emerald-50 px-3 py-2 text-sm text-emerald-700 ring-1 ring-emerald-200 dark:bg-emerald-950/50 dark:text-emerald-300 dark:ring-emerald-900"
        >
          {estado.mensaje}
        </p>
      ) : null}

      <button
        type="submit"
        disabled={enviando}
        className="mt-2 rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 disabled:cursor-not-allowed disabled:bg-indigo-400"
      >
        {enviando ? "Creando…" : "Crear usuario"}
      </button>
    </form>
  );
}
