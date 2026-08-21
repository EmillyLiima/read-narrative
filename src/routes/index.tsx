import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, useEffect } from "react";

/*
O Trilha de Leitura é um espaço onde o usuário pode descobrir, organizar, ler, registrar e compartilhar suas experiências com histórias.
O livro é o centro do aplicativo. Biblioteca, progresso, diário, comunidade e clubes devem estar conectados à leitura.
Estética: biblioteca antiga renovada + diário artístico contemporâneo.
Paleta: creme (fundo), verde pastel (identidade).
*/
import { ArrowRight, Flame, NotebookPen, Sparkles } from "lucide-react";
import { Cover, ProgressBar } from "@/components/tg/BookBits";
import { communityFeed, formatDate, percent } from "@/lib/tg-data";
import { useTg } from "@/lib/tg-store";
import { ScreenHeader } from "@/components/tg/AppShell";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Início · Trilha de Leitura" },
      { name: "description", content: "Continue sua jornada literária." },
      { property: "og:title", content: "Início · Trilha de Leitura" },
      { property: "og:description", content: "Seu diário literário moderno." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Inicio,
});

function useSaudacao() {
  const [saudacao, setSaudacao] = useState("");
  useEffect(() => {
    const h = new Date().getHours();
    if (h < 6) setSaudacao("Boa madrugada");
    else if (h < 12) setSaudacao("Bom dia");
    else if (h < 19) setSaudacao("Boa tarde");
    else setSaudacao("Boa noite");
  }, []);
  return saudacao;
}


function Inicio() {
  const { reader, books, entries } = useTg();
  const saudacao = useSaudacao();

  const atual = books.find((b) => b.status === "lendo");
  const ultimoRegistro = entries[0];
  const p = atual ? percent(atual) : 0;

  return (
    <div className="flex flex-col gap-8">
      <ScreenHeader 
        title={`${saudacao}, ${reader.name}`} 
        subtitle="Sua Jornada"
        right={
          <Link to="/ofensiva" className="flex items-center gap-1.5 rounded-full bg-primary/10 px-3 py-1.5 text-ember active:scale-95 transition-transform">
            <Flame className="size-4 fill-ember" />
            <span className="text-sm font-bold">{reader.streak}</span>
          </Link>
        }

      />

      {/* Leitura Atual */}
      <section className="px-5">
        <h2 className="eyebrow mb-4">Lendo agora</h2>
        {atual ? (
          <div className="relative overflow-hidden rounded-3xl bg-paper p-5 cover-shadow">
            <div className="flex gap-5">
              <Cover book={atual} className="w-24 shrink-0" eager />
              <div className="flex flex-1 flex-col justify-center min-w-0">
                <h3 className="title-xl text-foreground truncate">{atual.title}</h3>
                <p className="text-muted-foreground">{atual.author}</p>
                
                <div className="mt-4">
                  <div className="flex justify-between text-[0.65rem] text-muted-foreground uppercase tracking-widest mb-1.5">
                    <span>Progresso</span>
                    <span>{p}%</span>
                  </div>
                  <ProgressBar value={p} />
                </div>
              </div>
            </div>
            <Link 
              to="/obra/$bookId" 
              params={{ bookId: atual.id }}
              className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-primary py-3.5 text-sm font-bold text-primary-foreground transition-transform active:scale-[0.98]"
            >
              Continuar lendo
              <ArrowRight className="size-4" />
            </Link>
          </div>
        ) : (
          <div className="rounded-3xl border-2 border-dashed border-muted p-10 text-center">
            <p className="text-muted-foreground">Nenhuma leitura em andamento.</p>
            <Link to="/biblioteca" className="mt-4 inline-block text-sm font-medium text-primary underline">Ir para biblioteca</Link>
          </div>
        )}
      </section>

      {/* Acesso Rápido ao Caderno */}
      <section className="px-5">
        <div className="flex items-center justify-between mb-4">
          <h2 className="eyebrow">Caderno</h2>
          <span className="text-[0.7rem] text-muted-foreground uppercase tracking-widest">Ver tudo</span>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <Link to="/novo-registro" className="flex flex-col gap-3 rounded-2xl bg-accent/30 p-4 active:scale-95 transition-transform">
            <NotebookPen className="size-5 text-primary" />
            <div>
              <p className="text-sm font-medium">Novo registro</p>
              <p className="text-[0.65rem] text-muted-foreground">Pensamentos e notas</p>
            </div>
          </Link>
          <Link to="/clubes" className="flex flex-col gap-3 rounded-2xl bg-primary/5 p-4 border border-primary/10 active:scale-95 transition-transform">
            <Sparkles className="size-5 text-ember" />
            <div>
              <p className="text-sm font-medium">Memórias</p>
              <p className="text-[0.65rem] text-muted-foreground">Recordações de leitura</p>
            </div>
          </div>
          </Link>


      </section>

      {/* Atividade Recente */}
      <section className="px-5">
        <h2 className="eyebrow mb-4">Atividade recente</h2>
        <div className="space-y-4">
          {communityFeed.slice(0, 3).map((item, i) => (
            <div key={i} className="flex items-start gap-3">
              <div className="size-8 rounded-full bg-accent/50 flex-shrink-0" />
              <div className="flex-1 text-sm leading-relaxed">
                <span className="font-bold">{item.name}</span>{" "}
                <span className="text-muted-foreground">{item.action}</span>{" "}
                <span className="font-medium">{item.subject}</span>
                <p className="text-[0.7rem] text-muted-foreground mt-0.5">{item.when}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
