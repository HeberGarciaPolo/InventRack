"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";

type ContextoMenuMovil = {
  abierto: boolean;
  abrir: () => void;
  cerrar: () => void;
  alternar: () => void;
};

const ContextoMenu = createContext<ContextoMenuMovil | null>(null);

export function ProveedorMenuMovil({ children }: { children: ReactNode }) {
  const [abierto, setAbierto] = useState(false);
  const abrir = useCallback(() => setAbierto(true), []);
  const cerrar = useCallback(() => setAbierto(false), []);
  const alternar = useCallback(() => setAbierto((valor) => !valor), []);
  const valor = useMemo(
    () => ({ abierto, abrir, cerrar, alternar }),
    [abierto, abrir, cerrar, alternar],
  );
  return (
    <ContextoMenu.Provider value={valor}>{children}</ContextoMenu.Provider>
  );
}

export function useMenuMovil() {
  const ctx = useContext(ContextoMenu);
  if (!ctx) {
    throw new Error(
      "useMenuMovil debe usarse dentro de <ProveedorMenuMovil>",
    );
  }
  return ctx;
}
