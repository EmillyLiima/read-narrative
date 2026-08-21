import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ChevronLeft, Mail } from "lucide-react";

export const Route = createFileRoute("/auth/recuperar-senha")({
  component: RecuperarSenha,
});

function RecuperarSenha() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="flex min-h-screen flex-col bg-background px-8 pt-12">
      <Link to="/auth/login" className="flex size-10 items-center justify-center rounded-full bg-paper border border-border/50 mb-8 active:scale-90 transition-transform">
        <ChevronLeft className="size-5" />
      </Link>

      {!submitted ? (
        <>
          <div className="space-y-2 mb-10">
            <h1 className="title-xl text-3xl text-foreground">Esqueceu a senha?</h1>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Não se preocupe, acontece. Informe seu e-mail para enviarmos o link de redefinição.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="email" className="eyebrow text-[0.6rem] ml-1">E-mail</Label>
              <Input 
                id="email" 
                type="email" 
                placeholder="seu@email.com" 
                className="h-12 rounded-2xl bg-paper border-border/50 focus:ring-primary/20"
                required 
              />
            </div>
            
            <div className="pt-4">
              <Button type="submit" className="w-full h-12 rounded-2xl bg-primary text-primary-foreground font-bold shadow-lg shadow-primary/20 active:scale-[0.98] transition-all">
                Enviar link de recuperação
              </Button>
            </div>
          </form>
        </>
      ) : (
        <div className="flex flex-col items-center justify-center text-center py-12 space-y-6">
          <div className="size-20 rounded-full bg-primary/10 flex items-center justify-center mb-2">
            <Mail className="size-10 text-primary" />
          </div>
          <div className="space-y-2">
            <h2 className="title-xl text-2xl">E-mail enviado!</h2>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Verifique sua caixa de entrada e siga as instruções para recuperar seu acesso.
            </p>
          </div>
          <Button 
            variant="link" 
            onClick={() => setSubmitted(false)} 
            className="text-[0.65rem] font-bold uppercase tracking-widest text-primary/60"
          >
            Não recebeu? Tentar novamente
          </Button>
        </div>
      )}
    </div>
  );
}
