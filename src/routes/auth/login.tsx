import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { useTg } from "@/lib/tg-store";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { Loader2 } from "lucide-react";

export const Route = createFileRoute("/auth/login")({
  component: Login,
});

function Login() {
  const { login } = useTg();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    const res = await login(email, password);
    setLoading(false);
    
    if (res.success) {
      toast.success("Bem-vindo de volta!");
      navigate({ to: "/" });
    } else {
      toast.error(res.error || "Erro ao entrar.");
    }
  };

  return (
    <div className="flex flex-col h-full">
      <div className="mb-8 text-center px-4">
        <h1 className="text-3xl font-display text-primary mb-2">Entrar</h1>
        <p className="text-muted-foreground text-sm">Continue sua jornada literária.</p>
        <div className="mt-4 p-3 bg-accent/20 rounded-2xl text-[0.7rem] text-primary/80 border border-primary/10">
          Dica: Use <span className="font-bold">emilly@exemplo.com</span> / <span className="font-bold">senha123</span>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="flex flex-col gap-5 flex-1">
        <div className="space-y-2">
          <Label htmlFor="email">E-mail</Label>
          <Input 
            id="email" 
            type="email" 
            placeholder="seu@email.com" 
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required 
            className="rounded-xl h-12"
          />
        </div>

        <div className="space-y-2">
          <div className="flex justify-between items-center">
            <Label htmlFor="password">Senha</Label>
            <Link to="/auth/recuperar-senha" className="text-xs text-primary font-medium">
              Esqueci minha senha
            </Link>
          </div>
          <Input 
            id="password" 
            type="password" 
            placeholder="••••••••" 
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required 
            className="rounded-xl h-12"
          />
        </div>

        <Button 
          type="submit" 
          disabled={loading}
          className="w-full h-12 rounded-xl text-base font-bold mt-4"
        >
          {loading ? <Loader2 className="animate-spin" /> : "Entrar"}
        </Button>

        <div className="mt-auto text-center pt-8">
          <p className="text-sm text-muted-foreground">
            Não tem uma conta?{" "}
            <Link to="/auth/cadastro" className="text-primary font-bold">
              Criar conta
            </Link>
          </p>
        </div>
      </form>
    </div>
  );
}
