import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { ScreenHeader } from "@/components/tg/AppShell";
import { useTg } from "@/lib/tg-store";
import { useEffect } from "react";

import { BookRow, Cover } from "@/components/tg/BookBits";
import { Flame, BookOpen, Trophy, Settings, ChevronRight, Edit3, LogOut, Users, BookMarked, Calendar } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { useMemo } from "react";

export const Route = createFileRoute("/perfil/")({
  head: () => ({
    meta: [
      { title: "Perfil · Trilha de Leitura" },
      { name: "description", content: "Sua jornada literária e estatísticas." },
      { property: "og:title", content: "Perfil · Trilha de Leitura" },
      { property: "og:description", content: "Veja seus livros lidos e conquistas." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  beforeLoad: ({ context, location }) => {
    // Auth logic in component
  },
  component: Perfil,
});


function Perfil() {
  const { reader, books, userBooks, clubs, logout, entries, isAuthenticated } = useTg();
  const navigate = useNavigate();

  useEffect(() => {
    if (!isAuthenticated) {
      navigate({ to: "/auth/login" });
    }
  }, [isAuthenticated, navigate]);

  const userBooksLidos = useMemo(() => {
    if (!isAuthenticated) return [];
    return userBooks.filter(ub => ub.status === "lido" && ub.userId === reader.id);
  }, [userBooks, reader.id, isAuthenticated]);

  const userBooksLendo = useMemo(() => {
    if (!isAuthenticated) return [];
    return userBooks.filter(ub => ub.status === "lendo" && ub.userId === reader.id);
  }, [userBooks, reader.id, isAuthenticated]);

  const userBooksQueroLer = useMemo(() => {
    if (!isAuthenticated) return [];
    return userBooks.filter(ub => ub.status === "quero-ler" && ub.userId === reader.id);
  }, [userBooks, reader.id, isAuthenticated]);
  
  const paginasLidasCalculadas = useMemo(() => {
    if (!isAuthenticated) return 0;
    return userBooks.filter(ub => ub.userId === reader.id).reduce((acc, ub) => {
      const book = books.find(b => b.id === ub.bookId);
      if (!book) return acc;
      // Para livros "lidos", usamos o total de páginas do livro. 
      // Para "lendo", usamos a página atual.
      return acc + (ub.status === "lido" ? book.pages : ub.currentPage);
    }, 0);
  }, [userBooks, books, reader.id, isAuthenticated]);

  const meusClubes = useMemo(() => {
    if (!isAuthenticated) return [];
    return clubs.filter(c => c.joined);
  }, [clubs, isAuthenticated]);

  // Gêneros mais lidos
  const generosLidos = useMemo(() => {
    if (!isAuthenticated) return [];
    const counts: Record<string, number> = {};
    userBooks.filter(ub => ub.userId === reader.id).forEach(ub => {
      const book = books.find(b => b.id === ub.bookId);
      if (book) {
        counts[book.genre] = (counts[book.genre] || 0) + 1;
      }
    });
    return Object.entries(counts)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 4)
      .map(([genre]) => genre);
  }, [userBooks, books, reader.id, isAuthenticated]);

  // Livros no ano (simulado por enquanto, poderia usar userBook.finishedAt)
  const livrosNoAno = userBooksLidos.length;

  if (!isAuthenticated) return null;


  return (
    <div className="pb-32 bg-background min-h-screen">
      <header className="px-5 pt-10 pb-6 flex flex-col items-center text-center">

        <div className="relative mb-4 group">
          <div className="size-28 rounded-[2.5rem] bg-paper border-4 border-background p-1 shadow-xl overflow-hidden transition-transform active:scale-95">
            <div className="size-full rounded-[2rem] bg-accent/50 flex items-center justify-center text-3xl font-bold text-primary overflow-hidden">
              {reader.avatar ? (
                <img src={reader.avatar} alt={reader.name} className="size-full object-cover" />
              ) : (
                reader.name[0]
              )}
            </div>
          </div>
          <Link to="/ofensiva" className="absolute -bottom-1 -right-1 flex size-9 items-center justify-center rounded-full bg-paper shadow-lg border border-border/40 active:scale-95 transition-transform">
            <Flame className="size-5 fill-ember text-ember" />
            <span className="absolute -top-1 -right-1 bg-ember text-white text-[0.55rem] font-bold size-4 rounded-full flex items-center justify-center border border-paper shadow-sm">
              {reader.streak}
            </span>
          </Link>
        </div>
        
        <h1 className="title-2xl mb-1">{reader.name}</h1>
        <p className="text-sm text-primary font-medium tracking-wide mb-4">{reader.username}</p>
        
        <p className="px-8 text-sm leading-relaxed text-muted-foreground italic mb-6">
          "{reader.bio}"
        </p>

        <div className="flex gap-3 w-full max-w-[320px]">
          <Button asChild variant="outline" className="flex-1 rounded-2xl h-11 font-bold border-primary/20 bg-paper shadow-sm active:scale-95 transition-all">
            <Link to="/configuracoes">
              <Edit3 className="size-4 mr-2" />
              Editar
            </Link>
          </Button>
          <Button asChild variant="outline" className="size-11 rounded-2xl p-0 border-primary/20 bg-paper shadow-sm active:scale-95 transition-all">
            <Link to="/configuracoes">
              <Settings className="size-5 text-muted-foreground" />
            </Link>
          </Button>
        </div>
      </header>

      {/* Estatísticas Principais */}
      <section className="px-5 grid grid-cols-2 gap-3">
        <Link to="/seguidores" className="flex flex-col items-center justify-center rounded-3xl bg-paper p-5 border border-border/50 shadow-sm active:scale-[0.98] transition-all">
          <span className="text-2xl font-display text-foreground">{reader.followers}</span>
          <span className="text-[0.6rem] text-muted-foreground uppercase tracking-widest font-bold mt-1">Seguidores</span>
        </Link>
        <Link to="/seguidores" className="flex flex-col items-center justify-center rounded-3xl bg-paper p-5 border border-border/50 shadow-sm active:scale-[0.98] transition-all">
          <span className="text-2xl font-display text-foreground">{reader.following}</span>
          <span className="text-[0.6rem] text-muted-foreground uppercase tracking-widest font-bold mt-1">Seguindo</span>
        </Link>
        <Link to="/biblioteca" search={{ status: 'read' }} className="flex flex-col items-center justify-center rounded-3xl bg-paper p-5 border border-border/50 shadow-sm active:scale-[0.98] transition-all">
          <span className="text-2xl font-display text-foreground">{userBooksLidos.length}</span>
          <span className="text-[0.6rem] text-muted-foreground uppercase tracking-widest font-bold mt-1">Livros lidos</span>
        </Link>
        <Link to="/estatisticas" className="flex flex-col items-center justify-center rounded-3xl bg-paper p-5 border border-border/50 shadow-sm active:scale-[0.98] transition-all">
          <span className="text-2xl font-display text-foreground">{paginasLidasCalculadas.toLocaleString('pt-BR')}</span>
          <span className="text-[0.6rem] text-muted-foreground uppercase tracking-widest font-bold mt-1">Páginas lidas</span>
        </Link>
      </section>

      {/* Jornada Literária */}
      <section className="mt-12 px-5">
        <h2 className="eyebrow uppercase tracking-[0.2em] mb-6">Jornada Literária</h2>
        
        <div className="grid grid-cols-2 gap-4">
          <div className="col-span-2 rounded-3xl bg-primary/5 p-6 border border-primary/10">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="size-10 rounded-2xl bg-paper flex items-center justify-center shadow-sm">
                  <Calendar className="size-5 text-primary" />
                </div>
                <div>
                  <p className="text-sm font-bold">Livros no ano</p>
                  <p className="text-[0.65rem] text-muted-foreground">Meta: 24 livros</p>
                </div>
              </div>
              <span className="text-2xl font-display text-primary">{livrosNoAno}</span>
            </div>
            <div className="h-2 w-full bg-paper rounded-full overflow-hidden border border-border/20">
              <div 
                className="h-full bg-primary rounded-full transition-all duration-1000"
                style={{ width: `${Math.min(100, (livrosNoAno / 24) * 100)}%` }}
              />
            </div>
          </div>

          <div className="rounded-3xl bg-paper p-5 border border-border/50 shadow-sm">
            <p className="text-[0.6rem] font-bold text-muted-foreground uppercase tracking-widest mb-3">Gêneros</p>
            <div className="space-y-2">
              {generosLidos.map(g => (
                <div key={g} className="flex items-center justify-between">
                  <span className="text-[0.7rem] font-medium truncate max-w-[80px]">{g}</span>
                  <div className="h-1 flex-1 mx-2 bg-accent/20 rounded-full overflow-hidden">
                    <div className="h-full bg-primary rounded-full w-2/3" />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-3xl bg-paper p-5 border border-border/50 shadow-sm flex flex-col justify-between">
            <p className="text-[0.6rem] font-bold text-muted-foreground uppercase tracking-widest mb-1">Clubes</p>
            <div className="flex items-end justify-between">
              <Users className="size-6 text-ember" />
              <span className="text-2xl font-display">{meusClubes.length}</span>
            </div>
            <p className="text-[0.55rem] text-muted-foreground mt-2 leading-tight">Ativo em {meusClubes.length} comunidades</p>
          </div>
        </div>
      </section>

      {/* Gráfico de Evolução */}
      <section className="mt-12 px-5">
        <h2 className="eyebrow uppercase tracking-[0.2em] mb-6">Páginas por mês</h2>
        <div className="rounded-3xl bg-paper p-6 border border-border/50 shadow-md">
          <div className="flex items-end justify-between h-36 gap-2.5 mb-3">
            {[120, 240, 180, 320, 290, 410, 380, 210, 340, 450, 280, 190].map((val, i) => {
              const h = (val / 500) * 100;
              return (
                <div key={i} className="flex-1 flex flex-col items-center gap-2 group">
                  <div 
                    className="w-full bg-primary/10 rounded-t-lg transition-all group-hover:bg-primary relative"
                    style={{ height: `${h}%` }}
                  >
                     <div className="absolute -top-6 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity bg-foreground text-background text-[0.6rem] font-bold px-1.5 py-0.5 rounded pointer-events-none">
                       {val}
                     </div>
                  </div>
                </div>
              );
            })}
          </div>
          <div className="flex justify-between text-[0.55rem] text-muted-foreground font-bold uppercase tracking-widest">
            <span>Jan</span>
            <span>Jun</span>
            <span>Dez</span>
          </div>
        </div>
      </section>

      {/* Minha Leitura Atual */}
      <section className="mt-12">
        <div className="px-5 mb-6 flex items-center justify-between">
          <h2 className="eyebrow uppercase tracking-[0.2em]">Minha Leitura</h2>
          <Link to="/biblioteca" className="text-[0.65rem] text-primary font-bold uppercase tracking-widest flex items-center gap-1">
            Estante Completa <ChevronRight className="size-3" />
          </Link>
        </div>
        
        <div className="flex gap-5 overflow-x-auto pb-6 px-5 scrollbar-hide">
          {userBooksLendo.map(ub => {
            const book = books.find(b => b.id === ub.bookId);
            if (!book) return null;
            return (
              <div key={ub.bookId} className="flex flex-col gap-3 shrink-0 w-32 group">
                <Link to="/obra/$bookId" params={{ bookId: book.id }} search={{ status: 'reading' }}>
                  <Cover book={book} className="w-32 shadow-lg group-active:scale-95 transition-transform" />
                </Link>
                <div>
                  <p className="text-[0.7rem] font-bold truncate leading-tight mb-0.5">{book.title}</p>
                  <p className="text-[0.6rem] text-muted-foreground truncate">{book.author}</p>
                </div>
              </div>
            );
          })}
          {userBooksLendo.length === 0 && (
            <div className="w-full py-10 rounded-3xl border-2 border-dashed border-border/50 text-center flex flex-col items-center">
               <BookMarked className="size-8 text-muted-foreground/30 mb-3" />
               <p className="text-xs text-muted-foreground italic px-10">Você não está lendo nenhum livro no momento.</p>
            </div>
          )}
        </div>
      </section>

      {/* Clubes do Perfil */}
      <section className="mt-8 px-5">
        <h2 className="eyebrow uppercase tracking-[0.2em] mb-6">Meus Clubes</h2>
        <div className="space-y-3">
          {meusClubes.map(club => (
            <Link 
              key={club.id} 
              to="/clubes" 
              className="flex items-center gap-4 p-4 rounded-2xl bg-paper border border-border/50 shadow-sm active:scale-[0.99] transition-all"
            >
              <div className="size-12 rounded-xl bg-accent/20 flex items-center justify-center overflow-hidden shrink-0">
                <Users className="size-6 text-primary" />
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="text-sm font-bold truncate">{club.name}</h3>
                <p className="text-[0.65rem] text-muted-foreground truncate">{club.theme}</p>
              </div>
              <div className="text-right">
                <p className="text-[0.7rem] font-bold text-primary">{club.members.length}</p>
                <p className="text-[0.55rem] text-muted-foreground uppercase font-medium">Membros</p>
              </div>
            </Link>
          ))}
          {meusClubes.length === 0 && (
            <p className="text-[0.7rem] text-muted-foreground italic text-center py-4">Você ainda não participa de nenhum clube.</p>
          )}
        </div>
      </section>

      {/* Ações de Conta */}
      <section className="mt-16 px-5 flex flex-col gap-4">
        <AlertDialog>
          <AlertDialogTrigger asChild>
            <Button variant="ghost" className="w-full h-14 rounded-2xl text-ember font-bold flex items-center justify-center gap-3 active:bg-ember/5">
              <LogOut className="size-5" />
              Sair da conta
            </Button>
          </AlertDialogTrigger>
          <AlertDialogContent className="rounded-[2rem] max-w-[90vw] md:max-w-md">
            <AlertDialogHeader>
              <AlertDialogTitle className="title-xl text-center">Sair da conta?</AlertDialogTitle>
              <AlertDialogDescription className="text-center text-sm">
                Tem certeza que deseja sair da sua conta? Você precisará entrar novamente para acessar seus livros.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter className="flex-col sm:flex-col gap-2 mt-4">
              <AlertDialogAction onClick={() => { logout(); navigate({ to: "/landing" }); }} className="rounded-2xl h-12 bg-ember text-ember-foreground font-bold order-first sm:order-first">
                Sim, sair
              </AlertDialogAction>
              <AlertDialogCancel className="rounded-2xl h-12 font-bold border-none bg-accent/20">
                Cancelar
              </AlertDialogCancel>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
        
        <p className="text-[0.6rem] text-center text-muted-foreground/40 uppercase tracking-widest font-bold pb-10">
          Trilha de Leitura v1.0.8
        </p>
      </section>
    </div>
  );
}