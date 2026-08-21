import { createFileRoute, Link } from "@tanstack/react-router";
import { ScreenHeader } from "@/components/tg/AppShell";
import { useTg } from "@/lib/tg-store";
import { BookRow } from "@/components/tg/BookBits";
import { Flame, BookOpen, Trophy, Settings } from "lucide-react";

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
  const { reader, books } = useTg();
  const lidos = books.filter(b => b.status === "lido");
  const paginasLidas = books.reduce((acc, b) => acc + (b.status === "lido" ? b.pages : b.currentPage), 0);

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
            { label: "Lidos", value: reader.booksRead, icon: BookOpen },
            { label: "Páginas", value: reader.pagesRead, icon: Trophy },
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

      {/* Conquistas / Gêneros Favoritos */}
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
          {lidos.slice(0, 3).map(book => (
            <li key={book.id}>
              <BookRow book={book} />
            </li>
          ))}
          {lidos.length === 0 && (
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
          <ChevronRightIcon className="size-4 text-muted-foreground rotate-180" />
        </Link>
      </section>

    </div>
  );
}

function ChevronRightIcon({ className }: { className?: string }) {
  return (
    <svg 
      className={className} 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="2" 
      strokeLinecap="round" 
      strokeLinejoin="round"
    >
      <path d="M15 18l-6-6 6-6" />
    </svg>
  );
}
