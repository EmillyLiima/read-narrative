import { createFileRoute, Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { BookOpen, Sparkles, ArrowRight } from "lucide-react";

export const Route = createFileRoute("/landing")({
  component: Landing,
});

function Landing() {
  return (
    <div className="flex flex-col min-h-screen bg-[#fdfaf6] p-6 justify-between text-[#2c3e2d]">
      <div className="flex flex-col items-center mt-12 text-center gap-6">
        <div className="size-20 rounded-[2rem] bg-primary flex items-center justify-center shadow-lg transform -rotate-6">
          <BookOpen className="size-10 text-white" />
        </div>
        
        <div>
          <h1 className="text-4xl font-display text-primary mb-3">Trilha de Leitura</h1>
          <p className="text-lg font-medium opacity-80 max-w-[280px] mx-auto leading-relaxed">
            Seu próximo capítulo começa aqui. Organize sua jornada literária.
          </p>
        </div>
      </div>

      <div className="flex flex-col gap-4 mb-8">
        <div className="bg-white/50 border border-primary/10 rounded-3xl p-6 mb-4 flex items-center gap-4">
          <div className="size-12 rounded-2xl bg-amber-100 flex items-center justify-center text-amber-600">
            <Sparkles className="size-6" />
          </div>
          <div>
            <p className="font-bold text-sm">Sketchbook Literário</p>
            <p className="text-xs opacity-70">Transforme suas leituras em memórias visuais.</p>
          </div>
        </div>

        <Link to="/auth/cadastro" className="w-full">
          <Button className="w-full h-14 rounded-2xl text-lg font-bold shadow-md active:scale-95 transition-transform">
            Criar minha conta
          </Button>
        </Link>
        
        <Link to="/auth/login" className="w-full">
          <Button variant="outline" className="w-full h-14 rounded-2xl text-lg font-bold border-2 border-primary/20 text-primary active:scale-95 transition-transform">
            Já tenho uma conta
          </Button>
        </Link>
        
        <p className="text-[0.65rem] text-center opacity-50 px-8 mt-4">
          Ao continuar, você concorda com nossos Termos de Uso e Política de Privacidade.
        </p>
      </div>
    </div>
  );
}
