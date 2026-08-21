import { createFileRoute, Link } from "@tanstack/react-router";
import { Plus } from "lucide-react";
import { useState } from "react";
import { BookRow } from "@/components/tg/BookBits";
import { ScreenHeader } from "@/components/tg/AppShell";
import { statusLabel, type BookStatus } from "@/lib/tg-data";
import { useTg } from "@/lib/tg-store";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/biblioteca")({
  head: () => ({
    meta: [
      { title: "Biblioteca · Trilha de Leitura" },
      { name: "description", content: "Suas obras organizadas: lendo agora, quero ler e lidos." },
      { property: "og:title", content: "Biblioteca · Trilha de Leitura" },
      { property: "og:description", content: "Organize sua jornada literária." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Biblioteca,
});

const abas: BookStatus[] = ["lendo", "quero-ler", "lido"];

function Biblioteca() {
  const { books } = useTg();
  const [aba, setAba] = useState<BookStatus | "todos">("lendo");
  
  const lista = books.filter((b) => {
    if (aba === "todos") return true;
    return b.status === aba;
  });

  const abasExtended = ["todos", ...abas];

  return (
    <div className="pb-20">
      <ScreenHeader
        title="Biblioteca"
        subtitle={`${books.length} obras cadastradas`}
        right={
          <Link
            to="/nova-obra"
            className="flex size-11 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg shadow-primary/20 active:scale-90 transition-transform"
            aria-label="Adicionar obra"
          >
            <Plus className="size-6" />
          </Link>
        }
      />

      <div className="no-scrollbar flex gap-2 overflow-x-auto px-5 pb-4">
        {abasExtended.map((s) => (
          <button
            key={s}
            onClick={() => setAba(s as any)}
            className={cn(
              "h-9 shrink-0 rounded-full px-4 text-xs font-semibold tracking-wide transition-colors",
              aba === s
                ? "bg-primary text-primary-foreground shadow-sm"
                : "bg-primary/10 text-primary/80",

            )}
          >
            {s === "todos" ? "Todos" : statusLabel[s as BookStatus]}
          </button>
        ))}
      </div>

      {lista.length === 0 ? (
        <p className="px-5 py-16 text-center text-sm text-muted-foreground">
          Nada por aqui ainda.
          <br />
          <Link to="/nova-obra" className="mt-2 inline-block font-semibold underline">
            Cadastrar uma obra
          </Link>
        </p>
      ) : (
        <ul className="divide-y divide-border/70">
          {lista.map((b) => (
            <li key={b.id}>
              <BookRow book={b} />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
