"use client";

import { useActionState } from "react";
import { iniciarSesion, type EstadoFormulario } from "@/app/iniciar-sesion/acciones";
import { CampoPassword } from "@/componentes/CampoPassword";

type Props = {
  redirigirA?: string;
};

export function FormularioInicioSesion({ redirigirA }: Props) {
  const [estado, accion, enviando] = useActionState<EstadoFormulario, FormData>(
    iniciarSesion,
    null,
  );

  return (
    <form action={accion} className="flex flex-col gap-5" noValidate>
      {redirigirA ? <input type="hidden" name="redirigirA" value={redirigirA} /> : null}

      <div className="flex flex-col gap-2">
        <label htmlFor="email" className="text-sm font-medium text-slate-300">
          Correo electrónico
        </label>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          required
          className="rounded-lg bg-slate-950 px-3.5 py-2.5 text-slate-100 outline-none ring-1 ring-slate-700 transition-all placeholder:text-slate-500 focus:ring-2 focus:ring-emerald-500"
          placeholder="tu@correo.com"
        />
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="password" className="text-sm font-medium text-slate-300">
          Contraseña
        </label>
        <CampoPassword
          id="password"
          name="password"
          autoComplete="current-password"
          required
          minLength={8}
          placeholder="••••••••"
        />
      </div>

      {estado?.error ? (
        <p
          role="alert"
          className="rounded-lg bg-rose-500/10 px-3 py-2 text-sm text-rose-300 ring-1 ring-rose-500/30"
        >
          {estado.error}
        </p>
      ) : null}

      <button
        type="submit"
        disabled={enviando}
        className="mt-2 rounded-lg bg-emerald-500 px-4 py-2.5 text-sm font-semibold text-slate-950 shadow-sm transition-all hover:bg-emerald-400 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-300 disabled:cursor-not-allowed disabled:bg-emerald-700 disabled:text-slate-100"
      >
        {enviando ? "Ingresando…" : "Iniciar sesión"}
      </button>
    </form>
  );
}
