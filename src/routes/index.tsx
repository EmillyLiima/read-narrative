import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Flame, NotebookPen, Sparkles } from "lucide-react";
import { Cover, ProgressBar } from "@/components/tg/BookBits";
import { communityFeed, formatDate, percent } from "@/lib/tg-data";
import { useTg } from "@/lib/tg-store";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Início · TG" },
      { name: "description", content: "Continue sua leitura atual, sua ofensiva e seu caderno." },
      { property: "og:title", content: "Início · TG" },
      { property: "og:description", content: "Continue de onde você parou." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Inicio,
});

function saudacao() {
  const h = new Date().getHours();
  if (h < 6) return "Boa madrugada";
  if (h < 12) return "Bom dia";
  if (h < 19) return "Boa tarde";
  return "Boa noite";
}

function Inicio() {
  const { reader, books, entries } = useTg();
  const atual = books.find((b) => b.status === "lendo");
  const outros = books.filter((b) => b.status === "lendo" && b.id !== atual?.id);
  const ultimoRegistro = entries[0];

  return (
    <div className="pb-6">
      <header className="px-5 pt-9 pb-6">
        <p className="eyebrow">Sexta-feira</p>
        <h1 className="title-xl mt-1">
          {saudacao()}, {reader.name}.
        </h1>
      </header>

      {atual && (
        <section className="px-5">
          <p className="eyebrow mb-3">Você está lendo</p>
          <Link
            to="/obra/$bookId"
            params={{ bookId: atual.id }}
            className="block rounded-2xl border border-border paper-grain p-5 soft-shadow"
          >
            <div className="flex gap-5">
              <Cover book={atual} className="w-28 shrink-0" eager />
              <div className="flex min-w-0 flex-1 flex-col justify-center">
                <h2 className="font-display text-xl leading-tight">{atual.title}</h2>
                <p className="mt-0.5 text-xs text-muted-foreground">{atual.author}</p>
                <p className="mt-4 font-display text-2xl">{percent(atual)}%</p>
                <p className="text-[0.7rem] text-muted-foreground">
                  Página {atual.currentPage} de {atual.pages}
                </p>
                <ProgressBar value={percent(atual)} className="mt-2" />
              </div>
            </div>
            <span className="mt-5 flex h-12 items-center justify-center gap-2 rounded-xl bg-primary text-sm font-semibold tracking-wide text-primary-foreground">
              Continuar lendo <ArrowRight className="size-4" />
            </span>
          </Link>
        </section>
      )}

      <section className="mt-6 px-5">
        <div className="flex items-center gap-4 rounded-2xl border border-border bg-card px-5 py-4">
          <Flame className="size-6 text-ember" />
          <div className="flex-1">
            <p className="font-display text-lg leading-none">{reader.streak} dias de leitura</p>
            <p className="mt-1 text-xs text-muted-foreground">
              Última leitura: {reader.lastRead} · meta de {reader.dailyGoal} páginas
            </p>
          </div>
        </div>
      </section>

      {ultimoRegistro && (
        <section className="mt-6 px-5">
          <p className="eyebrow mb-3">Do seu caderno</p>
          <Link
            to="/obra/$bookId"
            params={{ bookId: ultimoRegistro.bookId }}
            className="block rounded-2xl border border-dashed border-primary/25 paper-grain px-5 py-4"
          >
            <p className="hand text-foreground">“{ultimoRegistro.text}”</p>
            <p className="mt-2 flex items-center gap-2 text-[0.7rem] text-muted-foreground">
              <NotebookPen className="size-3.5" /> {formatDate(ultimoRegistro.date)}
            </p>
          </Link>
        </section>
      )}

      {outros.length > 0 && (
        <section className="mt-7">
          <p className="eyebrow mb-3 px-5">Também em andamento</p>
          <div className="no-scrollbar flex gap-4 overflow-x-auto px-5 pb-1">
            {outros.map((b) => (
              <Link
                key={b.id}
                to="/obra/$bookId"
                params={{ bookId: b.id }}
                className="w-24 shrink-0"
              >
                <Cover book={b} />
                <p className="mt-2 truncate font-display text-xs">{b.title}</p>
                <ProgressBar value={percent(b)} className="mt-1" />
              </Link>
            ))}
          </div>
        </section>
      )}

      <section className="mt-7 px-5">
        <p className="eyebrow mb-3">Na comunidade</p>
        <ul className="space-y-3">
          {communityFeed.slice(0, 2).map((a, i) => (
            <li key={i} className="flex items-start gap-3">
              <span className="mt-1 flex size-8 shrink-0 items-center justify-center rounded-full bg-accent font-display text-sm">
                {a.name[0]}
              </span>
              <p className="text-sm leading-snug text-foreground">
                <span className="font-semibold">{a.name}</span> {a.action}{" "}
                <span className="font-display">{a.subject}</span>
                <span className="block text-[0.7rem] text-muted-foreground">{a.when}</span>
              </p>
            </li>
          ))}
        </ul>
        <Link
          to="/descobrir"
          className="mt-5 flex items-center justify-between rounded-2xl bg-accent px-5 py-4"
        >
          <span className="flex items-center gap-2 text-sm">
            <Sparkles className="size-4 text-ember" /> Sua próxima leitura
          </span>
          <ArrowRight className="size-4" />
        </Link>
      </section>
    </div>
  );
}
