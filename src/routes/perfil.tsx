import { createFileRoute, Link } from "@tanstack/react-router";
import { ScreenHeader } from "@/components/tg/AppShell";
import { useTg } from "@/lib/tg-store";
import { BookRow } from "@/components/tg/BookBits";
import { Flame, BookOpen, Trophy, Settings, ChevronRight } from "lucide-react";

export const Route = createFileRoute("/perfil")({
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
  component: Perfil,
});

function Perfil() {
  const { reader, books, userBooks } = useTg();
  
  const userBooksLidos = userBooks.filter(ub => ub.status === "lido");
  const paginasLidasCalculadas = userBooks.reduce((acc, ub) => {
    const book = books.find(b => b.id === ub.bookId);
    if (!book) return acc;
    return acc + (ub.status === "lido" ? book.pages : ub.currentPage);
  }, 0);

  return (
    <div className="pb-10">
      <header className="px-5 pt-8 pb-6 text-center">
        <div className="relative mx-auto mb-4 size-24">
          <div className="size-full rounded-full bg-accent/50 p-1">
            <div className="size-full rounded-full border-4 border-paper bg-primary/10 flex items-center justify-center text-3xl font-bold text-primary">
              {reader.name[0]}
            </div>
          </div>
          <div className="absolute -bottom-1 -right-1 flex size-8 items-center justify-center rounded-full bg-paper cover-shadow">
            <Flame className="size-4 fill-ember text-ember" />
          </div>
        </div>
        <h1 className="title-xl text-2xl">{reader.name}</h1>
        <p className="text-xs text-muted-foreground mt-1 uppercase tracking-widest">{reader.username}</p>
        <p className="mt-4 px-8 text-sm leading-relaxed text-muted-foreground italic">
          "{reader.bio}"
        </p>
      </header>

      {/* Estatísticas Rápidas */}
      <section className="mt-4 px-5">
        <div className="grid grid-cols-2 gap-3">
          <Link to="/perfil" className="flex flex-col items-center justify-center rounded-2xl bg-paper p-4 border border-border/50 cover-shadow">
            <span className="text-lg font-display">{reader.followers}</span>
            <span className="text-[0.6rem] text-muted-foreground uppercase tracking-widest">Seguidores</span>
          </Link>
          <Link to="/perfil" className="flex flex-col items-center justify-center rounded-2xl bg-paper p-4 border border-border/50 cover-shadow">
            <span className="text-lg font-display">{reader.following}</span>
            <span className="text-[0.6rem] text-muted-foreground uppercase tracking-widest">Seguindo</span>
          </Link>
        </div>
        <div className="grid grid-cols-3 gap-3 mt-3">
          {[
            { label: "Lidos", value: userBooksLidos.length, icon: BookOpen },
            { label: "Páginas", value: paginasLidasCalculadas, icon: Trophy },
            { label: "Ofensiva", value: reader.streak, icon: Flame, highlight: true, to: "/ofensiva" }
          ].map((stat, i) => (
            <Link 
              key={i} 
              to={stat.to || "/perfil"}
              className="flex flex-col items-center justify-center rounded-2xl bg-paper p-4 border border-border/50 cover-shadow"
            >
              <stat.icon className={`size-4 mb-2 ${stat.highlight ? 'text-ember fill-ember' : 'text-primary'}`} />
              <span className="text-lg font-display">{stat.value}</span>
              <span className="text-[0.6rem] text-muted-foreground uppercase tracking-widest">{stat.label}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* Minha Evolução */}
      <section className="mt-10 px-5">
        <h2 className="eyebrow mb-4">Minha evolução</h2>
        <div className="rounded-3xl bg-paper p-5 border border-border/50 cover-shadow">
          <div className="flex items-end justify-between h-32 gap-2 mb-2">
            {[30, 45, 25, 60, 40, 55, 75, 50, 65, 80, 45, 90].map((h, i) => (
              <div 
                key={i} 
                className="flex-1 bg-primary/20 rounded-t-lg transition-all hover:bg-primary"
                style={{ height: `${h}%` }}
              />
            ))}
          </div>
          <div className="flex justify-between text-[0.5rem] text-muted-foreground font-bold uppercase tracking-tighter">
            <span>Jan</span>
            <span>Jun</span>
            <span>Dez</span>
          </div>
          <p className="text-[0.65rem] text-center text-muted-foreground mt-4 italic">
            Você leu <span className="text-primary font-bold">{Math.round(paginasLidasCalculadas / 12)} páginas</span> em média por mês.
          </p>
        </div>
      </section>

      {/* Gêneros Favoritos */}
      <section className="mt-10 px-5">
        <h2 className="eyebrow mb-4">Gêneros favoritos</h2>
        <div className="flex flex-wrap gap-2">
          {["Fantasia", "Mistério", "Ficção Científica", "Drama"].map(g => (
            <span key={g} className="px-4 py-2 rounded-full bg-accent/30 text-xs font-semibold">
              {g}
            </span>
          ))}
        </div>
      </section>

      {/* Histórico de Leitura */}
      <section className="mt-10">
        <div className="px-5 mb-4 flex items-center justify-between">
          <h2 className="eyebrow">Últimos lidos</h2>
          <span className="text-[0.7rem] text-muted-foreground uppercase tracking-widest">Ver todos</span>
        </div>
        <ul className="divide-y divide-border/70">
          {userBooksLidos.slice(0, 3).map(ub => {
            const book = books.find(b => b.id === ub.bookId);
            if (!book) return null;
            return (
              <li key={ub.bookId}>
                <BookRow book={book} userBook={ub} />
              </li>
            );
          })}
          {userBooksLidos.length === 0 && (
            <p className="px-5 py-4 text-sm text-muted-foreground italic text-center">
              Você ainda não marcou nenhuma obra como lida.
            </p>
          )}
        </ul>
      </section>

      {/* Configurações / Logout */}
      <section className="mt-12 px-5">
        <Link to="/configuracoes" className="flex w-full items-center justify-between p-4 rounded-2xl bg-accent/10 border border-transparent active:bg-accent/20 transition-colors">
          <div className="flex items-center gap-3">
            <Settings className="size-5 text-muted-foreground" />
            <span className="text-sm font-medium">Configurações da conta</span>
          </div>
          <ChevronRight className="size-4 text-muted-foreground" />
        </Link>
      </section>

    </div>
  );
}
