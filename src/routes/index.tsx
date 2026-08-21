import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState, useEffect } from "react";

/*
O Trilha de Leitura é um espaço onde o usuário pode descobrir, organizar, ler, registrar e compartilhar suas experiências com histórias.
O livro é o centro do aplicativo. Biblioteca, progresso, diário, comunidade e clubes devem estar conectados à leitura.
Estética: biblioteca antiga renovada + diário artístico contemporâneo.
Paleta: creme (fundo), verde pastel (identidade).
*/
import { ArrowRight, Flame, NotebookPen, Sparkles, Quote, Star } from "lucide-react";
import { Cover, ProgressBar } from "@/components/tg/BookBits";
import { formatDate, percent } from "@/lib/tg-data";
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
  beforeLoad: ({ context, location }) => {
    // Note: In TanStack Router, we check auth state here or in the component.
    // Since we're using a simulated provider, we'll stick to the component useEffect 
    // to avoid context issues during the build/prerender phase.
  },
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
  const { isAuthenticated, reader, books, userBooks, entries } = useTg();
  const navigate = useNavigate();
  const saudacao = useSaudacao();

  useEffect(() => {
    if (!isAuthenticated) {
      navigate({ to: "/auth/login" });
    }
  }, [isAuthenticated, navigate]);

  if (!isAuthenticated) return null;

  const ubAtual = userBooks.find((ub) => ub.status === "lendo");
  const atual = ubAtual ? books.find(b => b.id === ubAtual.bookId) : null;
  const p = (atual && ubAtual) ? percent(atual.pages, ubAtual.currentPage) : 0;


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

      {/* Meta Diária e Ofensiva */}
      <section className="px-5">
        <Link 
          to="/ofensiva" 
          className="block rounded-3xl bg-primary text-primary-foreground p-6 shadow-md relative overflow-hidden active:scale-[0.98] transition-all"
        >
          <div className="relative z-10">
            <div className="flex items-center justify-between mb-4">
              <span className="text-[0.65rem] font-bold uppercase tracking-[0.2em] opacity-80">Meta de Leitura</span>
              <div className="flex items-center gap-1.5">
                <Flame className="size-4 fill-ember text-ember" />
                <span className="text-sm font-bold">{reader.streak} dias</span>
              </div>
            </div>
            
            <div className="flex items-end justify-between mb-3">
              <div className="text-3xl font-display">
                {reader.dailyGoalProgress} <span className="text-sm font-medium opacity-60">/ {reader.dailyGoal} págs</span>
              </div>
              {reader.dailyGoalProgress >= reader.dailyGoal && (
                <span className="text-[0.6rem] bg-paper/20 px-2 py-1 rounded-full font-bold uppercase tracking-wider">Meta concluída!</span>
              )}
            </div>

            <div className="h-2 w-full bg-paper/20 rounded-full overflow-hidden">
              <div 
                className="h-full bg-paper rounded-full transition-all duration-700"
                style={{ width: `${Math.min(100, (reader.dailyGoalProgress / reader.dailyGoal) * 100)}%` }}
              />
            </div>
          </div>
          <Sparkles className="absolute -right-6 -bottom-6 size-24 opacity-10 rotate-12" />
        </Link>
      </section>

      {/* Leitura Atual */}
      <section className="px-5">
        <h2 className="eyebrow mb-4">Lendo agora</h2>
        {(atual && ubAtual) ? (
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
              search={{ status: 'reading' }}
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
        </div>
        <div className="grid grid-cols-2 gap-3">
          <Link to="/novo-registro" search={{ bookId: undefined }} className="flex flex-col gap-3 rounded-2xl bg-accent/30 p-4 active:scale-95 transition-transform">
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
          </Link>
        </div>
      </section>

      {/* Atividade Recente */}
      <section className="px-5">
        <h2 className="eyebrow mb-4">Atividade recente</h2>
        <div className="space-y-4">
          {entries.slice(0, 3).map((entry) => {
            const entryBook = books.find(b => b.id === entry.bookId);
            return (
              <div key={entry.id} className="flex items-start gap-4 p-4 rounded-2xl bg-paper border border-border/40 cover-shadow">
                <div className="size-10 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                  {entry.kind === "nota" && <NotebookPen className="size-5 text-primary" />}
                  {entry.kind === "citacao" && <Quote className="size-5 text-primary" />}
                  {entry.kind === "memoria" && <Sparkles className="size-5 text-ember" />}
                  {entry.kind === "resenha" && <Star className="size-5 text-ember" />}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-1">
                    <p className="text-[0.65rem] text-muted-foreground font-bold uppercase tracking-widest">{formatDate(entry.date)}</p>
                    {entry.page && <p className="text-[0.6rem] text-muted-foreground italic">p. {entry.page}</p>}
                  </div>
                  <p className="text-xs font-bold truncate mb-1">{entryBook?.title || "Obra desconhecida"}</p>
                  <p className="text-[0.7rem] text-muted-foreground line-clamp-2 italic">
                    {entry.text}
                  </p>
                </div>
              </div>
            );
          })}
          {entries.length === 0 && (
            <div className="p-8 rounded-3xl border-2 border-dashed border-border/50 text-center">
              <p className="text-sm text-muted-foreground">Sua timeline está vazia. Comece a registrar sua jornada!</p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
