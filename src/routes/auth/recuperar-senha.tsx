import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { ChevronLeft, MailCheck } from "lucide-react";

export const Route = createFileRoute("/auth/recuperar-senha")({
  component: RecuperarSenha,
});

function RecuperarSenha() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
    toast.success("E-mail de recuperação enviado!");
  };

  if (sent) {
    return (
      <div className="flex flex-col items-center justify-center h-full text-center">
        <div className="size-20 rounded-full bg-primary/10 flex items-center justify-center mb-6">
          <MailCheck className="size-10 text-primary" />
        </div>
        <h1 className="text-2xl font-display text-primary mb-3">E-mail enviado</h1>
        <p className="text-muted-foreground mb-8">
          Enviamos as instruções para <strong>{email}</strong>. Verifique sua caixa de entrada e spam.
        </p>
        <Link to="/auth/login" className="w-full">
          <Button className="w-full h-12 rounded-xl font-bold">
            Voltar para o login
          </Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full">
      <Link to="/auth/login" className="flex items-center gap-2 text-primary text-sm font-medium mb-8">
        <ChevronLeft className="size-4" />
        Voltar para entrar
      </Link>

      <div className="mb-8">
        <h1 className="text-3xl font-display text-primary mb-2">Recuperar senha</h1>
        <p className="text-muted-foreground">Esqueceu sua senha? Sem problemas, nós ajudamos você.</p>
      </div>

      <form onSubmit={handleSubmit} className="flex flex-col gap-6">
        <div className="space-y-2">
          <Label htmlFor="email">E-mail da sua conta</Label>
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

        <Button type="submit" className="w-full h-12 rounded-xl text-base font-bold">
          Enviar instruções
        </Button>
      </form>
    </div>
  );
}
