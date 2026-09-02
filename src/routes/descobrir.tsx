import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { Search, Filter, X, Plus, Users, BookOpen, UserPlus, UserCheck, CheckCircle2, Star, MessageSquare, PlusCircle, ChevronRight } from "lucide-react";
import { useState, useMemo, useEffect } from "react";
import { ScreenHeader } from "@/components/tg/AppShell";
import { Cover } from "@/components/tg/BookBits";
import { genres as defaultGenres, type Activity, type User } from "@/lib/tg-data";
import { useTg } from "@/lib/tg-store";
import { cn } from "@/lib/utils";
import { Drawer, DrawerContent, DrawerHeader, DrawerTitle, DrawerTrigger, DrawerFooter, DrawerClose } from "@/components/ui/drawer";
import { Button } from "@/components/ui/button";


export const Route = createFileRoute("/descobrir")({
  head: () => ({
    meta: [
      { title: "Descobrir · Trilha de Leitura" },
      { name: "description", content: "Encontre sua próxima grande história." },
      { property: "og:title", content: "Descobrir · Trilha de Leitura" },
      { property: "og:description", content: "Listas temáticas e recomendações baseadas nos seus dados." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Descobrir,
});

type Mode = "livros" | "leitores" | "atividades";

function Descobrir() {
  const { books, userBooks, customGenres, getUserBook, isAuthenticated } = useTg();
  const [q, setQ] = useState("");
  const [mode, setMode] = useState<Mode>("livros");
  const navigate = useNavigate();

  useEffect(() => {
    if (!isAuthenticated) {
      navigate({ to: "/auth/login" });
    }
  }, [isAuthenticated, navigate]);

  const [isFilterOpen, setIsFilterOpen] = useState(false);

  
  // Filtros
  const [selectedGenres, setSelectedGenres] = useState<string[]>([]);
  const [selectedStatus, setSelectedStatus] = useState<string | null>(null);


  const allGenres = useMemo(() => {
    const combined = new Set([...defaultGenres, ...customGenres]);
    books.forEach(b => combined.add(b.genre));
    return Array.from(combined).sort();
  }, [books, customGenres]);

  const filteredBooks = useMemo(() => {
    return books.filter(b => {
      const matchesSearch = !q || 
        b.title.toLowerCase().includes(q.toLowerCase()) || 
        b.author.toLowerCase().includes(q.toLowerCase()) ||
        b.genre.toLowerCase().includes(q.toLowerCase());
      
      const matchesGenre = selectedGenres.length === 0 || selectedGenres.includes(b.genre);
      
      const userBook = getUserBook(b.id);
      const matchesStatus = !selectedStatus || (userBook && userBook.status === selectedStatus);
      
      return matchesSearch && matchesGenre && matchesStatus;
    });
  }, [books, q, selectedGenres, selectedStatus, getUserBook]);

  // Seções (só aparecem se não houver busca ativa)
  const showSections = !q && selectedGenres.length === 0 && !selectedStatus;

  const populares = useMemo(() => 
    [...books].sort((a, b) => (b.addedCount || 0) - (a.addedCount || 0)).slice(0, 8), 
  [books]);

  const maisLidos = useMemo(() => 
    [...books].sort((a, b) => (b.readingCount || 0) - (a.readingCount || 0)).slice(0, 8),
  [books]);

  const novas = useMemo(() => 
    [...books].sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()).slice(0, 8),
  [books]);

  const paraVoce = useMemo(() => {
    const notInLibrary = books.filter(b => !userBooks.some(ub => ub.bookId === b.id));
    const fallback = [...notInLibrary]
      .sort((a, b) => (b.globalRating || 0) - (a.globalRating || 0) || (b.addedCount || 0) - (a.addedCount || 0))
      .slice(0, 8);

    if (userBooks.length === 0) return fallback;

    // Pegar gêneros mais lidos pelo usuário
    const userGenres: Record<string, number> = {};
    userBooks.forEach(ub => {
      const b = books.find(book => book.id === ub.bookId);
      if (b) userGenres[b.genre] = (userGenres[b.genre] || 0) + 1;
    });
    
    const topGenres = Object.entries(userGenres)
      .sort((a, b) => b[1] - a[1])
      .map(e => e[0]);
    
    const recommended = notInLibrary
      .filter(b => topGenres.includes(b.genre))
      .slice(0, 8);

    return recommended.length > 0 ? recommended : fallback;
  }, [books, userBooks]);


  const toggleGenre = (g: string) => {
    setSelectedGenres(prev => 
      prev.includes(g) ? prev.filter(x => x !== g) : [...prev, g]
    );
  };

  const clearFilters = () => {
    setSelectedGenres([]);
    setSelectedStatus(null);
  };

  if (!isAuthenticated) return null;

  return (
    <div className="pb-24">
      <ScreenHeader title="Descobrir" subtitle="Explore novos horizontes" />

      {/* Busca e Filtro */}
      <div className="sticky top-0 z-20 bg-background/80 backdrop-blur-md px-5 py-3 flex gap-2">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder={mode === "leitores" ? "Buscar leitores..." : "Título, autor ou gênero..."}
            className="w-full h-11 bg-accent/30 rounded-xl pl-10 pr-4 text-sm outline-none focus:ring-2 ring-primary/20 transition-all"
          />
          {q && (
            <button onClick={() => setQ("")} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground">
              <X className="size-4" />
            </button>
          )}
        </div>
        
        {mode === "livros" && (
        <Drawer open={isFilterOpen} onOpenChange={setIsFilterOpen}>

          <DrawerTrigger asChild>
            <button className={cn(
              "h-11 w-11 flex items-center justify-center rounded-xl border transition-all active:scale-95",
              (selectedGenres.length > 0 || selectedStatus) 
                ? "bg-primary text-primary-foreground border-primary" 
                : "bg-card border-border text-muted-foreground"
            )}>
              <Filter className="size-4" />
            </button>
          </DrawerTrigger>
          <DrawerContent className="max-h-[85vh]">
            <DrawerHeader>
              <DrawerTitle className="font-display">Filtrar Obras</DrawerTitle>
            </DrawerHeader>
            <div className="px-6 py-4 overflow-y-auto space-y-8">
              {/* Status Pessoal */}
              <div>
                <p className="eyebrow mb-4">Sua Biblioteca</p>
                <div className="flex flex-wrap gap-2">
                  {[
                    { id: 'lendo', label: 'Lendo' },
                    { id: 'quero-ler', label: 'Quero ler' },
                    { id: 'lido', label: 'Já li' }
                  ].map(s => (
                    <button
                      key={s.id}
                      onClick={() => setSelectedStatus(selectedStatus === s.id ? null : s.id)}
                      className={cn(
                        "px-4 py-2 rounded-full text-xs font-bold tracking-wider transition-all",
                        selectedStatus === s.id ? "bg-primary text-primary-foreground" : "bg-accent/40 text-muted-foreground"
                      )}
                    >
                      {s.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Gêneros */}
              <div>
                <p className="eyebrow mb-4">Gêneros</p>
                <div className="flex flex-wrap gap-2">
                  {allGenres.map(g => (
                    <button
                      key={g}
                      onClick={() => toggleGenre(g)}
                      className={cn(
                        "px-4 py-2 rounded-full text-xs font-bold tracking-wider transition-all",
                        selectedGenres.includes(g) ? "bg-primary text-primary-foreground" : "bg-accent/40 text-muted-foreground"
                      )}
                    >
                      {g}
                    </button>
                  ))}
                </div>
              </div>
            </div>
            <DrawerFooter className="flex-row gap-3">
              <Button variant="outline" className="flex-1 rounded-xl" onClick={clearFilters}>Limpar</Button>
              <Button className="flex-1 rounded-xl" onClick={() => setIsFilterOpen(false)}>Aplicar</Button>
            </DrawerFooter>
          </DrawerContent>
        </Drawer>
        )}
      </div>

      {/* Navegação interna */}
      <div className="px-5 pb-1">
        <div className="flex gap-1 rounded-xl bg-accent/30 p-1">
          {([
            { id: "livros", label: "Livros" },
            { id: "leitores", label: "Leitores" },
            { id: "atividades", label: "Atividades" },
          ] as { id: Mode; label: string }[]).map(t => (
            <button
              key={t.id}
              onClick={() => setMode(t.id)}
              className={cn(
                "flex-1 rounded-lg py-2 text-[0.7rem] font-bold uppercase tracking-wider transition-all",
                mode === t.id ? "bg-primary text-primary-foreground" : "text-muted-foreground"
              )}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {mode === "leitores" ? (
        <ReadersMode query={q} />
      ) : mode === "atividades" ? (
        <ActivitiesMode />
      ) : showSections ? (
        <div className="space-y-10 mt-4">

          {/* Seção: Populares */}
          <SectionHorizontal title="Populares entre leitores" books={populares} icon={<Users className="size-3" />} />
          
          {/* Seção: Mais lidos agora */}
          <SectionHorizontal 
            title="Mais lidos agora" 
            books={maisLidos} 
            icon={<BookOpen className="size-3" />} 
            statKey="readingCount" 
            statLabel="lendo" 
          />

          {/* Seção: Para você */}
          {paraVoce.length > 0 && (
            <SectionHorizontal 
              title="Para você" 
              subtitle="Baseado no que você curte"
              books={paraVoce} 
            />
          )}

          {/* Seção: Novas */}
          <SectionHorizontal title="Novas na comunidade" books={novas} />
        </div>
      ) : (
        <div className="px-5 mt-6 space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="eyebrow">
              {q ? `Resultados para "${q}"` : "Filtrando obras"}
            </h2>
            <p className="text-[0.65rem] text-muted-foreground font-bold uppercase tracking-widest">
              {filteredBooks.length} {filteredBooks.length === 1 ? 'obra' : 'obras'}
            </p>
          </div>

          {filteredBooks.length > 0 ? (
            <div className="grid grid-cols-2 gap-4">
              {filteredBooks.map(book => (
                <BookCard key={book.id} book={book} />
              ))}
            </div>
          ) : (
            <div className="py-20 text-center flex flex-col items-center gap-4">
              <div className="size-16 rounded-full bg-accent/30 flex items-center justify-center">
                <Search className="size-6 text-muted-foreground/50" />
              </div>
              <div>
                <p className="text-sm font-bold">Nenhuma obra encontrada</p>
                <p className="text-xs text-muted-foreground mt-1">Tente outros termos ou filtros.</p>
              </div>
              <Link to="/nova-obra" className="mt-2 flex items-center gap-2 text-xs font-bold text-primary underline">
                <Plus className="size-3" />
                Cadastrar manualmente
              </Link>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

function SectionHorizontal({ 
  title, 
  subtitle, 
  books, 
  icon, 
  statKey, 
  statLabel 
}: { 
  title: string, 
  subtitle?: string, 
  books: any[], 
  icon?: React.ReactNode,
  statKey?: string,
  statLabel?: string
}) {
  if (books.length === 0) return null;

  return (
    <section>
      <div className="px-5 mb-4 flex items-end justify-between">
        <div>
          <h2 className="eyebrow mb-0.5">{title}</h2>
          {subtitle && <p className="text-[0.65rem] text-muted-foreground italic">{subtitle}</p>}
        </div>
      </div>
      <div className="no-scrollbar flex gap-4 overflow-x-auto px-5 pb-2">
        {books.map(b => (
          <div key={b.id} className="w-[120px] shrink-0">
            <BookCard book={b} statKey={statKey} statLabel={statLabel} statIcon={icon} />
          </div>
        ))}
        <div className="w-1 flex-shrink-0" aria-hidden="true" /> {/* Spacer para o padding final */}
      </div>
    </section>
  );
}

function BookCard({ 
  book, 
  statKey, 
  statLabel, 
  statIcon 
}: { 
  book: any, 
  statKey?: string | undefined, 
  statLabel?: string | undefined, 
  statIcon?: React.ReactNode 
}) {
  const actualStatKey = statKey || "addedCount";
  const actualStatLabel = statLabel || "leitores";
  const { getUserBook } = useTg();
  const ub = getUserBook(book.id);
  const percent = ub ? Math.round((ub.currentPage / book.pages) * 100) : 0;

  return (
    <Link 
      to="/obra/$bookId" 
      params={{ bookId: book.id }} 
      search={{ status: 'details' }}
      className="group block active:scale-[0.98] transition-all"
    >
      <div className="relative aspect-[2/3] rounded-xl overflow-hidden shadow-md group-hover:shadow-lg transition-all">
        <Cover book={book} className="w-full h-full" eager />
        
        {/* Badge de Status do Usuário */}
        {ub && (
          <div className="absolute top-2 right-2 px-2 py-1 bg-black/60 backdrop-blur-md rounded-lg text-[0.5rem] font-bold text-white uppercase tracking-wider">
            {ub.status === 'lendo' ? `${percent}%` : ub.status === 'lido' ? 'Lido' : 'Quero ler'}
          </div>
        )}
      </div>
      
      <div className="mt-3 px-1">
        <h3 className="text-xs font-bold line-clamp-1 leading-tight">{book.title}</h3>
        <p className="text-[0.65rem] text-muted-foreground line-clamp-1 mt-0.5">{book.author}</p>
        
        <div className="mt-2 flex items-center gap-2">
          <div className="px-1.5 py-0.5 rounded bg-accent/40 text-[0.55rem] font-bold uppercase tracking-widest text-muted-foreground">
            {book.genre}
          </div>
          <div className="flex items-center gap-1 text-[0.65rem] text-muted-foreground font-medium">
            {statIcon}
            <span>{book[actualStatKey] || 0} {actualStatLabel}</span>
          </div>
        </div>
      </div>
    </Link>
  );
}
