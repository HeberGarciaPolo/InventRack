"use client";

import { useActionState } from "react";
import { iniciarSesion, type EstadoFormulario } from "@/app/iniciar-sesion/acciones";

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
        <label
          htmlFor="email"
          className="text-sm font-medium text-zinc-700 dark:text-zinc-300"
        >
          Correo electrónico
        </label>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          required
          className="rounded-lg bg-white px-3.5 py-2.5 text-zinc-900 outline-none ring-1 ring-zinc-300 transition focus:ring-2 focus:ring-indigo-500 dark:bg-zinc-900 dark:text-zinc-100 dark:ring-zinc-700"
          placeholder="tu@correo.com"
        />
      </div>

      <div className="flex flex-col gap-2">
        <label
          htmlFor="password"
          className="text-sm font-medium text-zinc-700 dark:text-zinc-300"
        >
          Contraseña
        </label>
        <input
          id="password"
          name="password"
          type="password"
          autoComplete="current-password"
          required
          minLength={8}
          className="rounded-lg bg-white px-3.5 py-2.5 text-zinc-900 outline-none ring-1 ring-zinc-300 transition focus:ring-2 focus:ring-indigo-500 dark:bg-zinc-900 dark:text-zinc-100 dark:ring-zinc-700"
          placeholder="••••••••"
        />
      </div>

      {estado?.error ? (
        <p
          role="alert"
          className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700 ring-1 ring-red-200 dark:bg-red-950/50 dark:text-red-300 dark:ring-red-900"
        >
          {estado.error}
        </p>
      ) : null}

      <button
        type="submit"
        disabled={enviando}
        className="mt-2 rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 disabled:cursor-not-allowed disabled:bg-indigo-400"
      >
        {enviando ? "Ingresando…" : "Iniciar sesión"}
      </button>
    </form>
  );
}
