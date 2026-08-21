import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowLeft } from "lucide-react";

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
    <div className="flex min-h-screen items-center justify-center bg-background px-5">
      <Card className="w-full max-w-sm border-none bg-paper shadow-lg">
        <CardHeader>
          <div className="flex items-center gap-2 mb-2">
            <Link to="/auth/login">
              <ArrowLeft className="size-4 text-muted-foreground" />
            </Link>
          </div>
          <CardTitle className="title-xl text-2xl">Recuperar Senha</CardTitle>
          <CardDescription>
            Enviaremos um link para o seu e-mail para redefinir sua senha.
          </CardDescription>
        </CardHeader>
        {!submitted ? (
          <form onSubmit={handleSubmit}>
            <CardContent>
              <div className="space-y-2">
                <Label htmlFor="email">E-mail</Label>
                <Input id="email" type="email" placeholder="exemplo@email.com" required />
              </div>
            </CardContent>
            <CardFooter>
              <Button type="submit" className="w-full bg-primary text-primary-foreground">
                Enviar Link
              </Button>
            </CardFooter>
          </form>
        ) : (
          <CardContent className="text-center py-6">
            <p className="text-sm text-muted-foreground">
              Link enviado! Verifique sua caixa de entrada.
            </p>
            <Button variant="link" onClick={() => setSubmitted(false)} className="mt-4 text-primary">
              Tentar novamente
            </Button>
          </CardContent>
        )}
      </Card>
    </div>
  );
}
