import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ChevronLeft } from "lucide-react";

export const Route = createFileRoute("/auth/cadastro")({
  component: Cadastro,
});

function Cadastro() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    nome: "",
    username: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulação de cadastro
    navigate({ to: "/" });
  };

  return (
    <div className="flex min-h-screen flex-col bg-background px-8 pt-12 pb-20">
      <Link to="/auth/login" className="flex size-10 items-center justify-center rounded-full bg-paper border border-border/50 mb-8 active:scale-90 transition-transform">
        <ChevronLeft className="size-5" />
      </Link>

      <div className="space-y-2 mb-10">
        <h1 className="title-xl text-3xl text-foreground">Nova jornada</h1>
        <p className="text-sm text-muted-foreground">Crie sua conta para começar a trilha.</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="nome" className="eyebrow text-[0.6rem] ml-1">Nome Completo</Label>
            <Input 
              id="nome" 
              placeholder="Seu nome" 
              className="h-12 rounded-2xl bg-paper border-border/50 focus:ring-primary/20"
              value={formData.nome}
              onChange={(e) => setFormData({...formData, nome: e.target.value})}
              required 
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="username" className="eyebrow text-[0.6rem] ml-1">Nome de Usuário</Label>
            <Input 
              id="username" 
              placeholder="@usuario" 
              className="h-12 rounded-2xl bg-paper border-border/50 focus:ring-primary/20"
              value={formData.username}
              onChange={(e) => setFormData({...formData, username: e.target.value})}
              required 
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="email" className="eyebrow text-[0.6rem] ml-1">E-mail</Label>
            <Input 
              id="email" 
              type="email" 
              placeholder="seu@email.com" 
              className="h-12 rounded-2xl bg-paper border-border/50 focus:ring-primary/20"
              value={formData.email}
              onChange={(e) => setFormData({...formData, email: e.target.value})}
              required 
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="password" className="eyebrow text-[0.6rem] ml-1">Senha</Label>
            <Input 
              id="password" 
              type="password" 
              className="h-12 rounded-2xl bg-paper border-border/50 focus:ring-primary/20"
              value={formData.password}
              onChange={(e) => setFormData({...formData, password: e.target.value})}
              required 
            />
          </div>
        </div>

        <div className="pt-4">
          <Button type="submit" className="w-full h-12 rounded-2xl bg-primary text-primary-foreground font-bold shadow-lg shadow-primary/20 active:scale-[0.98] transition-all">
            Criar minha conta
          </Button>
        </div>
      </form>

      <p className="mt-auto text-center text-xs text-muted-foreground py-8">
        Ao se cadastrar, você concorda com nossos{" "}
        <span className="font-bold text-foreground">Termos de Uso</span>.
      </p>
    </div>
  );
}
