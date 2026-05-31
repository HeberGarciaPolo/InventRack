"use client";

import { useState, type InputHTMLAttributes } from "react";

const CLASES_INPUT =
  "w-full rounded-lg bg-white px-3.5 py-2.5 pr-11 text-zinc-900 outline-none ring-1 ring-zinc-300 transition focus:ring-2 focus:ring-indigo-500 dark:bg-zinc-900 dark:text-zinc-100 dark:ring-zinc-700";

type Props = Omit<InputHTMLAttributes<HTMLInputElement>, "type" | "className">;

export function CampoPassword(props: Props) {
  const [visible, setVisible] = useState(false);

  return (
    <div className="relative">
      <input
        {...props}
        type={visible ? "text" : "password"}
        className={CLASES_INPUT}
      />
      <button
        type="button"
        onClick={() => setVisible((v) => !v)}
        aria-label={visible ? "Ocultar contraseña" : "Mostrar contraseña"}
        aria-pressed={visible}
        className="absolute inset-y-0 right-0 flex items-center rounded-r-lg px-3 text-zinc-400 transition hover:text-zinc-700 focus:outline-none focus-visible:text-indigo-600 dark:text-zinc-500 dark:hover:text-zinc-200 dark:focus-visible:text-indigo-400"
      >
        {visible ? <IconoOjoTachado /> : <IconoOjo />}
      </button>
    </div>
  );
}

function IconoOjo() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-5 w-5"
      aria-hidden="true"
    >
      <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  );
}

function IconoOjoTachado() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-5 w-5"
      aria-hidden="true"
    >
      <path d="m3 3 18 18" />
      <path d="M10.58 10.58A3 3 0 0 0 13.42 13.42" />
      <path d="M9.88 5.09A10.94 10.94 0 0 1 12 5c6.5 0 10 7 10 7a17.45 17.45 0 0 1-3.34 4.59" />
      <path d="M6.61 6.61C3.5 8.71 2 12 2 12s3.5 7 10 7a10.94 10.94 0 0 0 4.59-1.04" />
    </svg>
  );
}
