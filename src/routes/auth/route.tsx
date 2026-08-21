import { createFileRoute, Outlet, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/auth")({
  beforeLoad: ({ context, location }) => {
    // Se o usuário já estiver autenticado e tentar acessar /auth, redireciona para o início
    // Nota: Como o store é client-side, isso é apenas uma conveniência visual.
    // A proteção real acontece no TgProvider ou via context se disponível no loader.
  },
  component: AuthLayout,
});

function AuthLayout() {
  return (
    <div className="min-h-screen bg-accent/40 flex flex-col items-center justify-center p-5">
      <div className="w-full max-w-[420px] bg-background rounded-[2rem] shadow-xl overflow-hidden flex flex-col min-h-[600px]">
        <div className="flex-1 flex flex-col p-8">
          <Outlet />
        </div>
      </div>
    </div>
  );
}
