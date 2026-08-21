import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { ChevronLeft, Plus, Image as ImageIcon, X } from "lucide-react";
import { useState, useEffect } from "react";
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

const field =
  "h-12 w-full rounded-2xl border border-border/50 bg-paper px-4 text-sm outline-none placeholder:text-muted-foreground/50 focus:border-primary/50 transition-all shadow-sm";

function NovaObra() {
  const { addBook, addToLibrary, userCategories, customGenres, addGenre, addCategory, isAuthenticated } = useTg();
  const navigate = useNavigate();

  useEffect(() => {
    if (!isAuthenticated) {
      navigate({ to: "/auth/login" });
    }
  }, [isAuthenticated, navigate]);

  if (!isAuthenticated) return null;

  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [pages, setPages] = useState("");
  const [kind, setKind] = useState<WorkKind>("Livro");
  const [genre, setGenre] = useState(genres[0]!);
  const [status, setStatus] = useState<BookStatus>("quero-ler");
  const [cover, setCover] = useState("");
  const [synopsis, setSynopsis] = useState("");
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [newGenre, setNewGenre] = useState("");
  const [showNewGenre, setShowNewGenre] = useState(false);
  const [newCategory, setNewCategory] = useState("");

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setCover(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) {
      toast.error("O título é obrigatório");
      return;
    }
    if (!author.trim()) {
      toast.error("O autor é obrigatório");
      return;
    }

    const bookId = addBook({
      title,
      author,
      genre: showNewGenre ? newGenre : genre,
      pages: parseInt(pages) || 0,
      cover: cover || undefined,
      kind,
      synopsis,
    });

    if (showNewGenre && newGenre) {
      addGenre(newGenre);
    }

    addToLibrary(bookId, status, selectedCategories);
    
    toast.success("Obra adicionada à sua biblioteca!");
    navigate({ to: "/obra/$bookId", params: { bookId }, search: { status: 'details' } });
  };

  const allGenres = [...genres, ...customGenres, "Outro"];

  return (
    <div className="pb-10">
      <header className="flex h-20 items-center gap-4 px-5">
        <Link
          to="/biblioteca"
          className="flex size-10 items-center justify-center rounded-full bg-accent"
          aria-label="Voltar"
        >
          <ChevronLeft className="size-5" />
        </Link>
        <h1 className="title-xl">Nova obra</h1>
      </header>

      <form onSubmit={submit} className="space-y-6 px-5 pb-10">
        {/* Upload de Capa */}
        <section className="space-y-3">
          <label className="eyebrow block ml-1">Capa da Obra</label>
          <div className="flex justify-center">
            {cover ? (
              <div className="relative aspect-[3/4] w-36 rounded-3xl overflow-hidden border border-border shadow-md">
                <img src={cover} className="size-full object-cover" alt="Capa preview" />
                <button 
                  type="button"
                  onClick={() => setCover("")}
                  className="absolute top-2 right-2 size-8 rounded-full bg-black/50 text-white flex items-center justify-center backdrop-blur-md active:scale-90"
                >
                  <X className="size-4" />
                </button>
              </div>
            ) : (
              <label className="w-full aspect-[16/9] rounded-[2rem] border-2 border-dashed border-border/50 bg-paper/50 flex flex-col items-center justify-center gap-2 text-muted-foreground hover:bg-accent/10 transition-colors cursor-pointer group">
                <div className="size-12 rounded-2xl bg-primary/5 flex items-center justify-center group-hover:scale-110 transition-transform">
                  <ImageIcon className="size-6 text-primary/40" />
                </div>
                <span className="text-[0.65rem] font-bold uppercase tracking-widest opacity-60">Upload da capa</span>
                <input type="file" accept="image/*" className="sr-only" onChange={handleFileUpload} />
              </label>
            )}
          </div>
        </section>

        {/* Informações Básicas */}
        <div className="space-y-4">
          <div>
            <label className="eyebrow mb-2 block">Título *</label>
            <input
              className={field}
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Ex.: Duna"
              required
            />
          </div>
          <div>
            <label className="eyebrow mb-2 block">Autor *</label>
            <input
              className={field}
              value={author}
              onChange={(e) => setAuthor(e.target.value)}
              placeholder="Ex.: Frank Herbert"
              required
            />
          </div>
        </div>

        {/* Detalhes */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="eyebrow mb-2 block">Páginas</label>
            <input
              type="number"
              className={field}
              value={pages}
              onChange={(e) => setPages(e.target.value)}
              placeholder="0"
            />
          </div>
          <div>
            <label className="eyebrow mb-2 block">Formato</label>
            <select
              className={field}
              value={kind}
              onChange={(e) => setKind(e.target.value as WorkKind)}
            >
              {workKinds.map((k) => (
                <option key={k} value={k}>
                  {k}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Gênero */}
        <div>
          <label className="eyebrow mb-2 block">Gênero</label>
          <select
            className={field}
            value={showNewGenre ? "Outro" : genre}
            onChange={(e) => {
              if (e.target.value === "Outro") {
                setShowNewGenre(true);
              } else {
                setShowNewGenre(false);
                setGenre(e.target.value);
              }
            }}
          >
            {allGenres.map((g) => (
              <option key={g} value={g}>
                {g}
              </option>
            ))}
          </select>
          {showNewGenre && (
            <input
              className={cn(field, "mt-2 animate-in fade-in slide-in-from-top-2")}
              value={newGenre}
              onChange={(e) => setNewGenre(e.target.value)}
              placeholder="Digite o novo gênero"
            />
          )}
        </div>

        {/* Sinopse */}
        <div>
          <label className="eyebrow mb-2 block">Sinopse</label>
          <textarea
            className={cn(field, "h-24 py-3 resize-none")}
            value={synopsis}
            onChange={(e) => setSynopsis(e.target.value)}
            placeholder="Sobre o que é esta história?"
          />
        </div>

        {/* Status e Categorias */}
        <div className="space-y-4 pt-2 border-t border-border/30">
          <div>
            <label className="eyebrow mb-2 block">Status inicial na Biblioteca</label>
            <select
              className={field}
              value={status}
              onChange={(e) => setStatus(e.target.value as BookStatus)}
            >
              {(Object.keys(statusLabel) as BookStatus[]).map((s) => (
                <option key={s} value={s}>
                  {statusLabel[s]}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="eyebrow mb-3 block">Categorias Pessoais</label>
            <div className="flex flex-wrap gap-2">
              {userCategories.map(cat => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => {
                    setSelectedCategories(prev => 
                      prev.includes(cat) ? prev.filter(c => c !== cat) : [...prev, cat]
                    );
                  }}
                  className={cn(
                    "px-4 py-1.5 rounded-full text-[0.65rem] font-bold uppercase tracking-widest transition-all border",
                    selectedCategories.includes(cat)
                      ? "bg-primary text-primary-foreground border-primary"
                      : "bg-accent/30 text-muted-foreground border-border/30"
                  )}
                >
                  {cat}
                </button>
              ))}
            </div>
            <div className="mt-3 flex gap-2">
               <input
                className={cn(field, "h-9 text-xs")}
                value={newCategory}
                onChange={(e) => setNewCategory(e.target.value)}
                placeholder="Nova categoria..."
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    if (newCategory) {
                      addCategory(newCategory);
                      setNewCategory("");
                    }
                  }
                }}
              />
              <button
                type="button"
                onClick={() => {
                  if (newCategory) {
                    addCategory(newCategory);
                    setNewCategory("");
                  }
                }}
                className="size-9 rounded-xl bg-accent flex items-center justify-center shrink-0 active:scale-90 transition-transform"
              >
                <Plus className="size-4" />
              </button>
            </div>
          </div>
        </div>

        <button
          type="submit"
          className="mt-4 h-14 w-full rounded-2xl bg-primary font-bold text-primary-foreground shadow-lg active:scale-[0.98] transition-transform"
        >
          Salvar na Biblioteca
        </button>
      </form>
    </div>
  );
}
