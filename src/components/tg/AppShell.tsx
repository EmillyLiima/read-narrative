import { Link, useRouterState } from "@tanstack/react-router";
import { BookOpen, Compass, Home, User, Users } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

const tabs = [
  { to: "/", label: "Início", icon: Home },
  { to: "/biblioteca", label: "Biblioteca", icon: BookOpen },
  { to: "/descobrir", label: "Descobrir", icon: Compass },
  { to: "/clubes", label: "Clubes", icon: Users },
  { to: "/perfil", label: "Perfil", icon: User },
];

export function AppShell({ children }: { children: ReactNode }) {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const isAuthRoute = pathname.startsWith("/auth") || pathname === "/landing"; // Assumindo uma rota de landing futura

  if (isAuthRoute) {
    return (
      <div className="min-h-screen bg-accent/40 md:py-8">
        <div className="mx-auto flex min-h-screen w-full max-w-[420px] flex-col bg-background md:min-h-[860px] md:rounded-[2rem] md:soft-shadow">
          <main className="flex-1">{children}</main>
        </div>
      </div>
    );
  }


  return (
    <div className="min-h-screen bg-accent/40 md:py-8">
      <div className="mx-auto flex min-h-screen w-full max-w-[420px] flex-col bg-background md:min-h-[860px] md:rounded-[2rem] md:soft-shadow">
        <main className="flex-1 pb-24">{children}</main>

        <nav className="fixed bottom-0 left-1/2 z-40 w-full max-w-[420px] -translate-x-1/2 border-t border-primary/20 bg-primary text-primary-foreground md:rounded-b-[2rem]">
          <ul className="flex items-stretch">
            {tabs.map(({ to, label, icon: Icon }) => {
              const active = to === "/" ? pathname === "/" : pathname.startsWith(to);
              return (
                <li key={to} className="flex-1">
                  <Link
                    to={to}
                    className={cn(
                      "flex h-16 flex-col items-center justify-center gap-1 text-[0.625rem] tracking-wide transition-opacity",
                      active ? "opacity-100" : "opacity-70",
                    )}
                  >
                    <Icon className="size-5" strokeWidth={active ? 2.1 : 1.6} />
                    <span>{label}</span>
                    <span
                      className={cn(
                        "h-[2px] w-6 rounded-full bg-primary-foreground transition-opacity",
                        active ? "opacity-100" : "opacity-0",
                      )}
                    />
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </div>
  );
}

export function ScreenHeader({
  title,
  subtitle,
  right,
}: {
  title: string;
  subtitle?: string;
  right?: ReactNode;
}) {
  return (
    <header className="flex items-end justify-between gap-3 px-5 pt-8 pb-4">
      <div>
        {subtitle && <p className="eyebrow mb-1">{subtitle}</p>}
        <h1 className="title-xl text-foreground">{title}</h1>
      </div>
      {right}
    </header>
  );
}
