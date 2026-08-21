import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { Plus } from "lucide-react";
import { useState, useEffect } from "react";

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
  const { books, userBooks, isAuthenticated, reader } = useTg();
  const [aba, setAba] = useState<BookStatus | "todos">("lendo");
  const navigate = useNavigate();

  useEffect(() => {
    if (!isAuthenticated) {
      navigate({ to: "/auth/login" });
    }
  }, [isAuthenticated, navigate]);

  const filteredUserBooks = userBooks.filter((ub) => {
    if (!isAuthenticated || ub.userId !== reader.id) return false;
    if (aba === "todos") return true;
    return ub.status === aba;
  });

  if (!isAuthenticated) return null;


  const abasExtended = ["todos", ...abas];

  return (
    <div className="pb-20">
      <ScreenHeader
        title="Biblioteca"
        subtitle={`${userBooks.length} obras na sua estante`}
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

      {filteredUserBooks.length === 0 ? (
        <p className="px-5 py-16 text-center text-sm text-muted-foreground">
          Nada por aqui ainda.
          <br />
          <Link to="/nova-obra" className="mt-2 inline-block font-semibold underline">
            Adicionar uma obra
          </Link>
        </p>
      ) : (
        <ul className="divide-y divide-border/70">
          {filteredUserBooks.map((ub) => {
            const book = books.find(b => b.id === ub.bookId);
            if (!book) return null;
            return (
              <li key={ub.bookId}>
                <BookRow book={book} userBook={ub} />
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
