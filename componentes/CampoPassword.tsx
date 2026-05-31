"use client";

import { useState, type InputHTMLAttributes } from "react";
import { Eye, EyeOff } from "lucide-react";

const CLASES_INPUT =
  "w-full rounded-lg bg-slate-950 px-3.5 py-2.5 pr-11 text-slate-100 outline-none ring-1 ring-slate-700 transition-all placeholder:text-slate-500 focus:ring-2 focus:ring-emerald-500";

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
        className="absolute inset-y-0 right-0 flex items-center rounded-r-lg px-3 text-slate-400 transition-all hover:text-slate-100 focus:outline-none focus-visible:text-emerald-400"
      >
        {visible ? (
          <EyeOff className="h-5 w-5" aria-hidden="true" />
        ) : (
          <Eye className="h-5 w-5" aria-hidden="true" />
        )}
      </button>
    </div>
  );
}
