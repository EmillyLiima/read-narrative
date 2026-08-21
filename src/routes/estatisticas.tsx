import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { ScreenHeader } from "@/components/tg/AppShell";
import { useTg } from "@/lib/tg-store";
import { useMemo, useState, useEffect } from "react";

import { 
  TrendingUp, 
  Book, 
  FileText, 
  Calendar, 
  PieChart, 
  History,
  ChevronRight,
  User
} from "lucide-react";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/estatisticas")({
  component: Estatisticas,
});

function Estatisticas() {
  const { userBooks, books, reader, isAuthenticated } = useTg();
  const [period, setPeriod] = useState<"mes" | "ano" | "tudo">("mes");
  const navigate = useNavigate();

  useEffect(() => {
    if (!isAuthenticated) {
      navigate({ to: "/auth/login" });
    }
  }, [isAuthenticated, navigate]);

  if (!isAuthenticated) return null;


  const stats = useMemo(() => {
    if (!isAuthenticated) return null;
    const userBooksFiltered = userBooks.filter(ub => ub.userId === reader.id);
    const lidos = userBooksFiltered.filter(ub => ub.status === "lido");
    const paginas = userBooksFiltered.reduce((acc, ub) => {
      const book = books.find(b => b.id === ub.bookId);
      if (!book) return acc;
      return acc + (ub.status === "lido" ? book.pages : ub.currentPage);
    }, 0);

    const generos: Record<string, number> = {};
    const autores: Record<string, number> = {};
    
    lidos.forEach(ub => {
      const book = books.find(b => b.id === ub.bookId);
      if (book) {
        generos[book.genre] = (generos[book.genre] || 0) + 1;
        autores[book.author] = (autores[book.author] || 0) + 1;
      }
    });

    const topGeneros = Object.entries(generos)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 3);
      
    const topAutores = Object.entries(autores)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 3);

    return {
      totalLidos: lidos.length,
      totalPaginas: paginas,
      topGeneros,
      topAutores,
      mediaMensal: Math.round(paginas / 12),
    };
  }, [userBooks, books, reader.id, isAuthenticated]);


  if (userBooks.length === 0) {
    return (
      <div className="min-h-screen bg-accent/10 pb-32">
        <ScreenHeader title="Estatísticas" />
        <div className="px-5 pt-32 flex flex-col items-center text-center">
          <History className="size-16 text-muted-foreground/20 mb-6" />
          <h2 className="title-xl mb-2">Comece sua primeira leitura</h2>
          <p className="text-sm text-muted-foreground px-10">
            Suas estatísticas e evolução literária aparecerão aqui conforme você registra suas leituras.
          </p>
        </div>
      </div>
    );
  }

  if (!stats) return null;

  return (
    <div className="min-h-screen bg-accent/10 pb-32">
      <ScreenHeader title="Estatísticas" />
      
      <div className="px-5 pt-6">
        {/* Seletor de Período */}
        <div className="flex bg-paper rounded-2xl p-1 mb-8 border border-border/40 shadow-sm">
          {(["mes", "ano", "tudo"] as const).map((p) => (
            <button
              key={p}
              onClick={() => setPeriod(p)}
              className={`flex-1 py-2 text-[0.65rem] font-bold uppercase tracking-widest rounded-xl transition-all ${
                period === p ? "bg-primary text-primary-foreground shadow-sm" : "text-muted-foreground"
              }`}
            >
              {p === "mes" ? "Este Mês" : p === "ano" ? "Este Ano" : "Tudo"}
            </button>
          ))}
        </div>

        {/* Cards Principais */}
        <div className="grid grid-cols-2 gap-4 mb-8">
          <div className="rounded-3xl bg-paper p-5 border border-border/50 shadow-sm">
            <Book className="size-5 text-primary mb-3" />
            <div className="text-3xl font-display">{stats.totalLidos}</div>
            <p className="text-[0.65rem] text-muted-foreground font-bold uppercase tracking-widest mt-1">Livros lidos</p>
          </div>
          <div className="rounded-3xl bg-paper p-5 border border-border/50 shadow-sm">
            <FileText className="size-5 text-ember mb-3" />
            <div className="text-3xl font-display">{stats.totalPaginas}</div>
            <p className="text-[0.65rem] text-muted-foreground font-bold uppercase tracking-widest mt-1">Páginas</p>
          </div>
        </div>

        {/* Evolução Mensal */}
        <section className="mb-10">
          <h2 className="eyebrow mb-4">Evolução de Páginas</h2>
          <div className="rounded-3xl bg-paper p-6 border border-border/50 shadow-sm">
            <div className="flex items-end justify-between h-32 gap-2 mb-4">
              {[80, 150, 120, 210, 190, 250].map((v, i) => (
                <div key={i} className="flex-1 bg-primary/10 rounded-t-lg relative group">
                  <div 
                    className="absolute bottom-0 left-0 right-0 bg-primary rounded-t-lg transition-all group-hover:brightness-110" 
                    style={{ height: `${(v / 250) * 100}%` }}
                  />
                </div>
              ))}
            </div>
            <div className="flex justify-between text-[0.55rem] text-muted-foreground font-bold uppercase tracking-widest">
              <span>Mar</span>
              <span>Abr</span>
              <span>Mai</span>
              <span>Jun</span>
              <span>Jul</span>
              <span>Ago</span>
            </div>
          </div>
        </section>

        {/* Gêneros e Autores */}
        <div className="grid grid-cols-1 gap-6 mb-10">
          <section>
            <h2 className="eyebrow mb-4">Gêneros Favoritos</h2>
            <div className="rounded-3xl bg-paper p-6 border border-border/50 shadow-sm space-y-4">
              {stats.topGeneros.map(([genre, count]) => (
                <div key={genre} className="space-y-1.5">
                  <div className="flex justify-between text-xs font-bold">
                    <span>{genre}</span>
                    <span className="text-muted-foreground">{count} obras</span>
                  </div>
                  <div className="h-1.5 w-full bg-accent/20 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-primary rounded-full" 
                      style={{ width: `${(count / stats.totalLidos) * 100}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section>
            <h2 className="eyebrow mb-4">Autores mais lidos</h2>
            <div className="space-y-3">
              {stats.topAutores.map(([author, count], i) => (
                <div key={author} className="flex items-center gap-4 p-4 rounded-2xl bg-paper border border-border/50 shadow-sm">
                  <div className="size-10 rounded-xl bg-accent/20 flex items-center justify-center font-bold text-primary">
                    {i + 1}
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-bold">{author}</p>
                    <p className="text-[0.65rem] text-muted-foreground uppercase tracking-widest">{count} livros concluídos</p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Retrospectiva */}
        <section className="mb-10">
          <h2 className="eyebrow mb-4">Minha Jornada</h2>
          <div className="rounded-3xl bg-primary text-primary-foreground p-8 shadow-lg relative overflow-hidden">
            <History className="absolute -right-4 -bottom-4 size-32 opacity-10 rotate-12" />
            <div className="relative z-10">
              <p className="text-[0.65rem] font-bold uppercase tracking-[0.2em] mb-4 opacity-80">Retrospectiva Editorial</p>
              <h3 className="title-xl mb-6">Sua história até aqui em {stats.totalPaginas} páginas.</h3>
              
              <div className="grid grid-cols-1 gap-4 text-sm font-medium">
                <div className="flex items-center justify-between border-b border-primary-foreground/20 pb-2">
                  <span className="opacity-70">Gênero mais explorado</span>
                  <span>{stats.topGeneros[0]?.[0] || "—"}</span>
                </div>
                <div className="flex items-center justify-between border-b border-primary-foreground/20 pb-2">
                  <span className="opacity-70">Média diária</span>
                  <span>{Math.round(stats.totalPaginas / 30)} págs</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="opacity-70">Ofensiva Recorde</span>
                  <span>{reader.bestStreak} dias</span>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}