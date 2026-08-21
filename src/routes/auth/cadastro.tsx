import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { useTg } from "@/lib/tg-store";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { Loader2 } from "lucide-react";

export const Route = createFileRoute("/auth/cadastro")({
  component: Cadastro,
});

function Cadastro() {
  const { signup } = useTg();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  
  const [formData, setFormData] = useState({
    name: "",
    username: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (formData.password !== formData.confirmPassword) {
      toast.error("As senhas não coincidem.");
      return;
    }

    if (formData.password.length < 6) {
      toast.error("A senha deve ter pelo menos 6 caracteres.");
      return;
    }

    setLoading(true);
    const res = await signup({
      name: formData.name,
      username: formData.username,
      email: formData.email,
      pass: formData.password,
    });
    setLoading(false);
    
    if (res.success) {
      toast.success("Conta criada com sucesso!");
      navigate({ to: "/" });
    } else {
      toast.error(res.error || "Erro ao criar conta.");
    }
  };

  return (
    <div className="flex flex-col h-full">
      <div className="mb-6 text-center">
        <h1 className="text-3xl font-display text-primary mb-2">Criar conta</h1>
        <p className="text-muted-foreground">Comece sua trilha literária hoje</p>
      </div>

      <form onSubmit={handleSubmit} className="flex flex-col gap-4 flex-1">
        <div className="space-y-1.5">
          <Label htmlFor="name">Nome completo</Label>
          <Input 
            id="name" 
            placeholder="Seu nome" 
            value={formData.name}
            onChange={(e) => setFormData({...formData, name: e.target.value})}
            required 
            className="rounded-xl h-11"
          />
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="username">Username</Label>
          <Input 
            id="username" 
            placeholder="@seu.nome" 
            value={formData.username}
            onChange={(e) => setFormData({...formData, username: e.target.value})}
            required 
            className="rounded-xl h-11"
          />
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="email">E-mail</Label>
          <Input 
            id="email" 
            type="email" 
            placeholder="seu@email.com" 
            value={formData.email}
            onChange={(e) => setFormData({...formData, email: e.target.value})}
            required 
            className="rounded-xl h-11"
          />
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="password">Senha</Label>
          <Input 
            id="password" 
            type="password" 
            placeholder="••••••••" 
            value={formData.password}
            onChange={(e) => setFormData({...formData, password: e.target.value})}
            required 
            className="rounded-xl h-11"
          />
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="confirmPassword">Confirmar senha</Label>
          <Input 
            id="confirmPassword" 
            type="password" 
            placeholder="••••••••" 
            value={formData.confirmPassword}
            onChange={(e) => setFormData({...formData, confirmPassword: e.target.value})}
            required 
            className="rounded-xl h-11"
          />
        </div>

        <Button 
          type="submit" 
          disabled={loading}
          className="w-full h-12 rounded-xl text-base font-bold mt-4"
        >
          {loading ? <Loader2 className="animate-spin" /> : "Criar conta"}
        </Button>

        <div className="mt-auto text-center py-4">
          <p className="text-sm text-muted-foreground">
            Já tem uma conta?{" "}
            <Link to="/auth/login" className="text-primary font-bold">
              Entrar
            </Link>
          </p>
        </div>
      </form>
    </div>
  );
}
