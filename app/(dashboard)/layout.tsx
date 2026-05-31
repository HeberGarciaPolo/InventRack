import { NavegacionLateral } from "@/componentes/NavegacionLateral";

export default function LayoutDashboard({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="flex min-h-svh flex-1">
      <NavegacionLateral />
      <main className="flex-1 overflow-y-auto bg-zinc-50 p-8 dark:bg-zinc-950">
        {children}
      </main>
    </div>
  );
}
