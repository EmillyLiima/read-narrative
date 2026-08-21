import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { ChevronLeft } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { genres, statusLabel, workKinds, type BookStatus, type WorkKind } from "@/lib/tg-data";
import { useTg } from "@/lib/tg-store";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/nova-obra")({
  head: () => ({
    meta: [
      { title: "Nova obra · Trilha de Leitura" },
      { name: "description", content: "Cadastre manualmente qualquer obra: livro, mangá, HQ, fanfic ou webnovel." },
      { property: "og:title", content: "Nova obra · Trilha de Leitura" },
      { property: "og:description", content: "Adicione uma nova história à sua biblioteca." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: NovaObra,
  });

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData(prev => ({ ...prev, cover: reader.result as string }));
      };
      reader.readAsDataURL(file);
    }
  };

const field =
  "h-12 w-full rounded-xl border border-input bg-card px-4 text-sm outline-none placeholder:text-muted-foreground/70 focus:border-primary";

function NovaObra() {
  const { addBook } = useTg();
  const navigate = useNavigate();
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [pages, setPages] = useState("");
  const [kind, setKind] = useState<WorkKind>("Livro");
  const [genre, setGenre] = useState(genres[0]!);
  const [status, setStatus] = useState<BookStatus>("quero-ler");
  const [cover, setCover] = useState("");

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) {
      toast("Dê um título para a obra.");
      return;
    }
    const id = addBook({
      title: title.trim(),
      author: author.trim() || "Autor desconhecido",
      kind,
      genre,
      pages: Math.max(1, Number(pages) || 100),
      status,
      cover: cover.trim() || undefined,
    });
    toast("Obra adicionada à sua biblioteca.");
    navigate({ to: "/obra/$bookId", params: { bookId: id } });
  };

  return (
    <div>
      <header className="flex items-center gap-3 px-5 pt-8 pb-6">
        <Link
          to="/biblioteca"
          className="flex size-10 items-center justify-center rounded-full bg-accent"
          aria-label="Voltar"
        >
          <ChevronLeft className="size-5" />
        </Link>
        <h1 className="title-xl">Nova obra</h1>
      </header>

      <form onSubmit={submit} className="space-y-5 px-5 pb-10">
        <div>
          <label className="eyebrow mb-2 block">Título</label>
          <input
            className={field}
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Ex.: Duna"
          />
        </div>
        <div>
          <label className="eyebrow mb-2 block">Autor</label>
          <input
            className={field}
            value={author}
            onChange={(e) => setAuthor(e.target.value)}
            placeholder="Ex.: Frank Herbert"
          />
        </div>
        <div>
          <label className="eyebrow mb-2 block">Páginas</label>
          <input
            className={field}
            value={pages}
            inputMode="numeric"
            onChange={(e) => setPages(e.target.value.replace(/\D/g, ""))}
            placeholder="412"
          />
        </div>
        <div>
          <label className="eyebrow mb-2 block">Tipo de obra</label>
          <div className="flex flex-wrap gap-2">
            {workKinds.map((k) => (
              <button
                key={k}
                type="button"
                onClick={() => setKind(k)}
                className={cn(
                  "h-10 rounded-full px-4 text-xs font-semibold",
                  kind === k ? "bg-primary text-primary-foreground" : "bg-accent",
                )}
              >
                {k}
              </button>
            ))}
          </div>
        </div>
        <div>
          <label className="eyebrow mb-2 block">Gênero</label>
          <div className="flex flex-wrap gap-2">
            {genres.map((g) => (
              <button
                key={g}
                type="button"
                onClick={() => setGenre(g)}
                className={cn(
                  "h-10 rounded-full px-4 text-xs font-semibold",
                  genre === g ? "bg-primary text-primary-foreground" : "bg-accent",
                )}
              >
                {g}
              </button>
            ))}
          </div>
        </div>
        <div>
          <label className="eyebrow mb-2 block">Status</label>
          <div className="flex gap-2">
            {(["lendo", "quero-ler", "lido"] as BookStatus[]).map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => setStatus(s)}
                className={cn(
                  "h-10 flex-1 rounded-full text-xs font-semibold",
                  status === s ? "bg-primary text-primary-foreground" : "bg-accent",
                )}
              >
                {statusLabel[s]}
              </button>
            ))}
          </div>
        </div>
        <div>
          <label className="eyebrow mb-2 block">Capa (link opcional)</label>
          <input
            className={field}
            value={cover}
            onChange={(e) => setCover(e.target.value)}
            placeholder="https://..."
          />
          <p className="mt-2 text-[0.7rem] text-muted-foreground">
            Sem capa, criamos uma capa tipográfica para a obra.
          </p>
        </div>

        <button
          type="submit"
          className="h-13 flex h-13 w-full items-center justify-center rounded-xl bg-primary py-4 text-sm font-semibold tracking-wide text-primary-foreground"
        >
          Adicionar à biblioteca
        </button>
      </form>
    </div>
  );
}
