import { createFileRoute, Link } from "@tanstack/react-router";
import { Search } from "lucide-react";
import { useState } from "react";
import { ScreenHeader } from "@/components/tg/AppShell";
import { Cover } from "@/components/tg/BookBits";
import { discoverLists, genres } from "@/lib/tg-data";
import { useTg } from "@/lib/tg-store";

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

      {q &&
        (resultados.length ? (
          <section className="mt-6">
            <p className="eyebrow mb-3 px-5">Resultados</p>
            <ul className="divide-y divide-border/70">
              {resultados.map((b) => (
                <li key={b.id}>
                  <Link
                    to="/obra/$bookId"
                    params={{ bookId: b.id }}
                    className="flex items-center gap-4 px-5 py-3"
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
          </section>
        ) : (
          <p className="px-5 pt-8 text-sm text-muted-foreground">
            Nada encontrado.{" "}
            <Link to="/nova-obra" className="font-semibold underline">
              Cadastrar manualmente
            </Link>
          </p>
        ))}

      <section className="mt-8">
        <p className="eyebrow mb-3 px-5">Populares entre leitores</p>
        <div className="no-scrollbar flex gap-4 overflow-x-auto px-5 pb-1">
          {books.map((b) => (
            <Link key={b.id} to="/obra/$bookId" params={{ bookId: b.id }} className="w-28 shrink-0">
              <Cover book={b} />
              <p className="mt-2 truncate font-display text-xs">{b.title}</p>
              <p className="truncate text-[0.65rem] text-muted-foreground">
                {b.readers ?? 0} lendo
              </p>
            </Link>
          ))}
        </div>
      </section>

      {discoverLists.map((l) => (
        <section key={l.title} className="mt-8 px-5">
          <p className="eyebrow">{l.subtitle}</p>
          <h2 className="mt-1 font-display text-xl">{l.title}</h2>
          <ul className="mt-3 divide-y divide-border/70 rounded-2xl border border-border paper-grain px-4">
            {l.items.map((i) => (
              <li key={i} className="py-3 font-display text-sm">
                {i}
              </li>
            ))}
          </ul>
        </section>
      ))}

      <section className="mt-8 px-5">
        <p className="eyebrow mb-3">Gêneros</p>
        <div className="flex flex-wrap gap-2">
          {genres.map((g) => (
            <span key={g} className="rounded-full bg-accent px-4 py-2 text-xs font-semibold">
              {g}
            </span>
          ))}
        </div>
      </section>
    </div>
  );
}
