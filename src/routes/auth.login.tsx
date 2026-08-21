import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { BookOpen } from "lucide-react";

export const Route = createFileRoute("/auth/login")({
  component: Login,
});

function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulação de login
    navigate({ to: "/" });
  };

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background px-8">
      <div className="w-full max-w-xs space-y-12">
        <div className="text-center space-y-4">
          <div className="inline-flex size-16 items-center justify-center rounded-3xl bg-primary/10 mb-2">
            <BookOpen className="size-8 text-primary" />
          </div>
          <h1 className="title-xl text-3xl text-foreground">Trilha de Leitura</h1>
          <p className="text-sm text-muted-foreground leading-relaxed">Sua jornada literária começa aqui.</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email" className="eyebrow text-[0.6rem] ml-1">E-mail</Label>
              <Input 
                id="email" 
                type="email" 
                placeholder="seu@email.com" 
                className="h-12 rounded-2xl bg-paper border-border/50 focus:ring-primary/20"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required 
              />
            </div>
            <div className="space-y-2">
              <div className="flex items-center justify-between ml-1">
                <Label htmlFor="password" className="eyebrow text-[0.6rem]">Senha</Label>
                <Link to="/auth/recuperar-senha" title="Esqueceu?" className="text-[0.6rem] font-bold uppercase tracking-widest text-primary/60">
                  Esqueceu?
                </Link>
              </div>
              <Input 
                id="password" 
                type="password" 
                className="h-12 rounded-2xl bg-paper border-border/50 focus:ring-primary/20"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required 
              />
            </div>
          </div>

          <div className="space-y-4 pt-2">
            <Button type="submit" className="w-full h-12 rounded-2xl bg-primary text-primary-foreground font-bold shadow-lg shadow-primary/20 active:scale-[0.98] transition-all">
              Entrar na trilha
            </Button>
            
            <Link 
              to="/auth/cadastro" 
              className="flex w-full h-12 items-center justify-center rounded-2xl border border-border/50 bg-paper/50 text-xs font-bold uppercase tracking-widest active:scale-[0.98] transition-all"
            >
              Criar nova conta
            </Link>
          </div>
        </form>

        <p className="text-center text-[0.6rem] text-muted-foreground uppercase tracking-[0.2em] pt-8">
          Versão 1.0.4 — 2026
        </p>
      </div>
    </div>
  );
}
