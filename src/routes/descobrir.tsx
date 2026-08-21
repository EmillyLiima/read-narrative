import { createFileRoute, Link } from "@tanstack/react-router";
import { Search } from "lucide-react";
import { useState } from "react";
import { ScreenHeader } from "@/components/tg/AppShell";
import { Cover } from "@/components/tg/BookBits";
import { discoverLists, genres } from "@/lib/tg-data";
import { useTg } from "@/lib/tg-store";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/descobrir")({
  head: () => ({
    meta: [
      { title: "Descobrir · Trilha de Leitura" },
      { name: "description", content: "Encontre sua próxima grande história." },
      { property: "og:title", content: "Descobrir · Trilha de Leitura" },
      { property: "og:description", content: "Listas temáticas e recomendações." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Descobrir,
});

function Descobrir() {
  const { books } = useTg();
  const [q, setQ] = useState("");
  const [activeGenre, setActiveGenre] = useState("Todos");

  const popularBooks = [...books].sort((a, b) => (b.readers || 0) - (a.readers || 0));
  
  const filteredRecommendations = books.filter(b => {
    const matchesSearch = q ? (b.title + b.author).toLowerCase().includes(q.toLowerCase()) : true;
    const matchesGenre = activeGenre === "Todos" ? true : b.genre === activeGenre;
    return matchesSearch && matchesGenre;
  });

  const genreList = ["Todos", ...genres];

  const resultados = q
    ? books.filter((b) => (b.title + b.author).toLowerCase().includes(q.toLowerCase()))
    : [];

  return (
    <div className="pb-6">
      <ScreenHeader title="Descobrir" subtitle="Sua próxima história" />

      <div className="px-5">
        <div className="flex h-12 items-center gap-3 rounded-xl border border-input bg-card px-4">
          <Search className="size-4 text-muted-foreground" />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Buscar obra ou autor"
            className="w-full bg-transparent text-sm outline-none placeholder:text-muted-foreground/70"
          />
        </div>
      </div>

      {!q && (
        <>
          <div className="no-scrollbar mt-6 flex gap-2 overflow-x-auto px-5">
            {genreList.map((g) => (
              <button
                key={g}
                onClick={() => setActiveGenre(g)}
                className={cn(
                  "h-8 shrink-0 rounded-full px-4 text-[0.65rem] font-bold uppercase tracking-wider transition-colors",
                  activeGenre === g
                    ? "bg-primary text-primary-foreground shadow-sm"
                    : "bg-accent/30 text-muted-foreground"
                )}
              >
                {g}
              </button>
            ))}
          </div>

          <section className="mt-8">
            <p className="eyebrow mb-3 px-5">Populares entre leitores</p>
            <div className="no-scrollbar flex gap-4 overflow-x-auto px-5 pb-1">
              {popularBooks.map((b) => (
                <Link key={b.id} to="/obra/$bookId" params={{ bookId: b.id }} search={{ status: 'details' }} className="w-28 shrink-0 active:scale-95 transition-transform">
                  <Cover book={b} />
                  <p className="mt-2 truncate font-display text-xs">{b.title}</p>
                  <p className="truncate text-[0.65rem] text-muted-foreground">
                    {b.readers ?? 0} lendo
                  </p>
                </Link>
              ))}
            </div>
          </section>

          <section className="mt-8 px-5">
            <p className="eyebrow mb-3">Recomendações</p>
            <div className="space-y-4">
              {filteredRecommendations.slice(0, 10).map((book) => (
                <Link 
                  key={book.id}
                  to="/obra/$bookId"
                  params={{ bookId: book.id }}
                  search={{ status: 'details' }}
                  className="flex gap-4 bg-paper rounded-2xl p-3 border border-border/50 active:scale-[0.98] transition-transform"
                >
                  <div className="size-20 rounded-xl overflow-hidden flex-none shadow-sm">
                    <img src={book.cover} className="size-full object-cover" alt={book.title} />
                  </div>
                  <div className="flex flex-col justify-center">
                    <p className="text-xs font-bold mb-0.5">{book.title}</p>
                    <p className="text-[0.65rem] text-muted-foreground mb-2">{book.author}</p>
                    <div className="inline-flex px-2 py-0.5 rounded-full bg-accent/30 text-[0.55rem] font-bold uppercase tracking-wider w-fit">
                      {book.genre}
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        </>
      )}

      {q && (
        <section className="mt-6">
          <p className="eyebrow mb-3 px-5">Resultados</p>
          {resultados.length ? (
            <ul className="divide-y divide-border/70">
              {resultados.map((b) => (
                <li key={b.id}>
                  <Link
                    to="/obra/$bookId"
                    params={{ bookId: b.id }}
                    search={{ status: 'details' }}
                    className="flex items-center gap-4 px-5 py-3 active:bg-accent/10"
                  >
                    <Cover book={b} className="w-12" />
                    <span>
                      <span className="block font-display text-sm">{b.title}</span>
                      <span className="block text-xs text-muted-foreground">{b.author}</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <p className="px-5 pt-8 text-sm text-muted-foreground">
              Nada encontrado.{" "}
              <Link to="/nova-obra" className="font-semibold underline">
                Cadastrar manualmente
              </Link>
            </p>
          )}
        </section>
      )}
    </div>
  );
}
