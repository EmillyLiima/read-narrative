import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { Search, Filter, X, Plus, Users, BookOpen, UserPlus, UserCheck, CheckCircle2, Star, MessageSquare, PlusCircle, ChevronRight, ChevronLeft, Sparkles, NotebookPen } from "lucide-react";
import { useState, useMemo, useEffect, useRef, useCallback } from "react";

import { ScreenHeader } from "@/components/tg/AppShell";
import { Cover } from "@/components/tg/BookBits";
import { genres as defaultGenres, type Activity, type User } from "@/lib/tg-data";
import { useTg } from "@/lib/tg-store";
import { cn } from "@/lib/utils";
import { Drawer, DrawerContent, DrawerHeader, DrawerTitle, DrawerTrigger, DrawerFooter, DrawerClose } from "@/components/ui/drawer";
import { Button } from "@/components/ui/button";


const MODES = ["livros", "leitores", "atividades"] as const;
type Mode = (typeof MODES)[number];

function parseMode(value: unknown): Mode {
  return typeof value === "string" && (MODES as readonly string[]).includes(value)
    ? (value as Mode)
    : "livros";
}

export const Route = createFileRoute("/descobrir")({
  validateSearch: (search: Record<string, unknown>) => ({
    mode: parseMode(search['mode']),
  }),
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

function Descobrir() {
  const { books, userBooks, customGenres, getUserBook, isAuthenticated } = useTg();
  const [q, setQ] = useState("");
  const { mode } = Route.useSearch();
  const navigate = useNavigate();
  const setMode = (next: Mode) =>
    navigate({ to: "/descobrir", search: { mode: next }, replace: true });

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
    const pool = notInLibrary.length > 0 ? notInLibrary : books;

    const popularity = (b: typeof books[number]) =>
      (b.addedCount || 0) + (b.readingCount || 0) + (b.globalRating || 0) * 2;

    const fallback = [...pool].sort((a, b) => popularity(b) - popularity(a)).slice(0, 8);

    if (userBooks.length === 0) return fallback;

    // Afinidade por gênero, calculada só com o que já existe na biblioteca do usuário
    const genreWeight: Record<string, number> = {};
    userBooks.forEach(ub => {
      const b = books.find(book => book.id === ub.bookId);
      if (!b) return;
      genreWeight[b.genre] = (genreWeight[b.genre] || 0) + (ub.status === "lido" || ub.status === "lendo" ? 2 : 1);
    });

    const ranked = [...pool].sort((a, b) => {
      const wa = genreWeight[a.genre] || 0;
      const wb = genreWeight[b.genre] || 0;
      if (wa !== wb) return wb - wa;
      return popularity(b) - popularity(a);
    });

    return ranked.slice(0, 8).length > 0 ? ranked.slice(0, 8) : fallback;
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

      <p className="px-5 -mt-2 pb-2 text-[0.72rem] leading-relaxed text-muted-foreground">
        Descubra seu próximo livro, novos leitores e o que está acontecendo na comunidade.
      </p>

      {/* Busca e Filtro */}
      <div className="sticky top-0 z-20 bg-background/80 backdrop-blur-md px-5 py-3 flex gap-2">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder={
              mode === "leitores"
                ? "Buscar leitores por nome ou @username..."
                : mode === "atividades"
                  ? "Explorar atividades..."
                  : "Buscar por título, autor ou gênero..."
            }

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
        <ActivitiesMode query={q} />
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
  const scrollerRef = useRef<HTMLDivElement | null>(null);
  const [canLeft, setCanLeft] = useState(false);
  const [canRight, setCanRight] = useState(false);

  const syncArrows = useCallback(() => {
    const el = scrollerRef.current;
    if (!el) return;
    setCanLeft(el.scrollLeft > 4);
    setCanRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
  }, []);

  // Desktop: roda do mouse vertical desliza o carrossel horizontalmente
  useEffect(() => {
    const el = scrollerRef.current;
    if (!el) return;
    const onWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaY) <= Math.abs(e.deltaX)) return;
      if (el.scrollWidth <= el.clientWidth) return;
      const atStart = el.scrollLeft <= 0;
      const atEnd = el.scrollLeft + el.clientWidth >= el.scrollWidth - 1;
      if ((atStart && e.deltaY < 0) || (atEnd && e.deltaY > 0)) return;
      e.preventDefault();
      el.scrollLeft += e.deltaY;
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, [books.length]);

  useEffect(() => {
    syncArrows();
    const el = scrollerRef.current;
    if (!el) return;
    el.addEventListener("scroll", syncArrows, { passive: true });
    window.addEventListener("resize", syncArrows);
    return () => {
      el.removeEventListener("scroll", syncArrows);
      window.removeEventListener("resize", syncArrows);
    };
  }, [syncArrows, books.length]);

  const nudge = (dir: 1 | -1) => {
    const el = scrollerRef.current;
    if (!el) return;
    // ~2 cards por clique, limitado à largura visível
    const step = Math.min(el.clientWidth - 40, 272);
    el.scrollBy({ left: dir * Math.max(140, step), behavior: "smooth" });
  };

  if (books.length === 0) return null;

  return (
    <section className="relative overflow-hidden">
      <div className="px-5 mb-4 flex items-end justify-between">
        <div>
          <h2 className="eyebrow mb-0.5">{title}</h2>
          {subtitle && <p className="text-[0.65rem] text-muted-foreground italic">{subtitle}</p>}
        </div>
      </div>
      <div className="relative">
        <div
          ref={scrollerRef}
          className="no-scrollbar flex w-full snap-x scroll-px-5 flex-nowrap gap-4 overflow-x-auto overflow-y-hidden overscroll-x-contain px-5 pb-2 [-webkit-overflow-scrolling:touch] [touch-action:pan-x_pan-y]"
        >
          {books.map(b => (
            <div key={b.id} className="w-[120px] shrink-0 snap-start">
              <BookCard book={b} statKey={statKey} statLabel={statLabel} statIcon={icon} />
            </div>
          ))}
          <div className="w-1 shrink-0" aria-hidden="true" /> {/* Spacer para o padding final */}
        </div>

        {canLeft && (
          <button
            type="button"
            aria-label={`Voltar em ${title}`}
            onClick={() => nudge(-1)}
            className="absolute left-1 top-[26%] hidden size-8 items-center justify-center rounded-full border border-border/60 bg-card/90 text-foreground shadow-md backdrop-blur-sm transition-all hover:bg-card active:scale-95 sm:flex"
          >
            <ChevronLeft className="size-4" />
          </button>
        )}
        {canRight && (
          <button
            type="button"
            aria-label={`Avançar em ${title}`}
            onClick={() => nudge(1)}
            className="absolute right-1 top-[26%] hidden size-8 items-center justify-center rounded-full border border-border/60 bg-card/90 text-foreground shadow-md backdrop-blur-sm transition-all hover:bg-card active:scale-95 sm:flex"
          >
            <ChevronRight className="size-4" />
          </button>
        )}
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

function FollowingStrip() {
  const { users, reader, followingIds } = useTg();

  const followed = useMemo(
    () => followingIds.map(id => users.find(u => u.id === id)).filter((u): u is User => !!u && u.id !== reader.id),
    [followingIds, users, reader.id],
  );

  const scrollToList = () => {
    document.getElementById("encontre-leitores")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section className="mt-5">
      <div className="flex items-center justify-between px-5 mb-3">
        <h2 className="eyebrow">Seguindo</h2>
        <Link to="/seguidores" className="text-[0.65rem] font-bold uppercase tracking-widest text-muted-foreground hover:text-foreground transition-colors">
          Rede social
        </Link>
      </div>
      {followed.length === 0 ? (
        <div className="mx-5 rounded-2xl border border-dashed border-border bg-accent/20 px-4 py-5 text-center">
          <div className="mx-auto mb-2 size-10 rounded-full bg-primary/10 flex items-center justify-center">
            <Sparkles className="size-4 text-primary" />
          </div>
          <p className="text-sm font-bold">Sua rede de leitura começa aqui.</p>
          <p className="mt-1 text-[0.7rem] leading-relaxed text-muted-foreground">
            Encontre leitores com gostos parecidos e acompanhe suas jornadas.
          </p>
          <button
            type="button"
            onClick={scrollToList}
            className="mt-3 rounded-full bg-primary px-4 py-2 text-[0.65rem] font-bold uppercase tracking-wider text-primary-foreground active:scale-95 transition-transform"
          >
            Explorar leitores
          </button>
        </div>
      ) : (
        <div className="flex gap-4 overflow-x-auto flex-nowrap scrollbar-hide px-5 pb-2" style={{ touchAction: "pan-x pan-y" }}>
          {followed.map(u => (
            <Link
              key={u.id}
              to="/perfil/$userId"
              params={{ userId: u.id }}
              className="flex shrink-0 flex-col items-center gap-1.5 active:scale-95 transition-transform"
            >
              <div className="size-14 rounded-full border-2 border-primary bg-primary/10 p-0.5">
                <div className="size-full overflow-hidden rounded-full bg-accent/50 flex items-center justify-center text-xs font-bold text-primary">
                  {u.avatar ? <img src={u.avatar} alt={`Avatar de ${u.name}`} loading="lazy" className="size-full object-cover" /> : u.name.slice(0, 1)}
                </div>
              </div>
              <span className="w-14 truncate text-center text-[0.6rem] font-bold text-muted-foreground">{u.name.split(" ")[0]}</span>
            </Link>
          ))}
        </div>
      )}
    </section>
  );
}

function ReadersMode({ query }: { query: string }) {
  const { users, reader, userBooks, books, followUser, unfollowUser, isFollowing } = useTg();

  const list = useMemo(() => {
    const term = query.trim().toLowerCase().replace(/^@/, "");
    return users
      .filter(u => u.id !== reader.id && u.isPublic !== false)
      .filter(u => !term || u.name.toLowerCase().includes(term) || (u.username || "").toLowerCase().includes(term));
  }, [users, reader.id, query]);

  const currentBookOf = (userId: string) => {
    const ub = userBooks.find(b => b.userId === userId && b.status === "lendo");
    return ub ? books.find(b => b.id === ub.bookId) : undefined;
  };

  const searching = !!query.trim();

  return (
    <>
      <p className="px-5 mt-4 text-[0.7rem] leading-relaxed text-muted-foreground">
        Encontre leitores e acompanhe suas jornadas.
      </p>

      {!searching && <FollowingStrip />}

      <div id="encontre-leitores" className="px-5 mt-6 space-y-3 scroll-mt-24">
        <div className="flex items-center justify-between">
          <h2 className="eyebrow">{searching ? "Resultados" : "Encontre leitores"}</h2>
          {list.length > 0 && (
            <p className="text-[0.65rem] text-muted-foreground font-bold uppercase tracking-widest">
              {list.length} {list.length === 1 ? "leitor" : "leitores"}
            </p>
          )}
        </div>

        {list.length === 0 ? (
          <div className="py-16 text-center flex flex-col items-center gap-3">
            <div className="size-16 rounded-full bg-accent/30 flex items-center justify-center">
              <Users className="size-6 text-muted-foreground/50" />
            </div>
            {searching ? (
              <>
                <p className="text-sm font-bold">Nenhum leitor com esse nome</p>
                <p className="text-xs text-muted-foreground">Tente outro nome ou @username.</p>
              </>
            ) : (
              <>
                <p className="text-sm font-bold">Ainda não há leitores por aqui</p>
                <p className="text-xs text-muted-foreground">Assim que a comunidade crescer, eles aparecem nesta lista.</p>
              </>
            )}
          </div>
        ) : (
          <ul className="space-y-2">
            {list.map((u: User) => {
              const following = isFollowing(u.id);
              const current = currentBookOf(u.id);
              return (
                <li key={u.id} className="flex items-center gap-3 rounded-2xl bg-card border border-border/60 p-3">
                  <Link to="/perfil/$userId" params={{ userId: u.id }} className="flex min-w-0 flex-1 items-center gap-3">
                    {u.avatar ? (
                      <img src={u.avatar} alt={`Avatar de ${u.name}`} loading="lazy" className="size-11 shrink-0 rounded-full object-cover" />
                    ) : (
                      <div className="size-11 shrink-0 rounded-full bg-primary/15 flex items-center justify-center font-display text-sm text-primary">
                        {u.name.slice(0, 1)}
                      </div>
                    )}
                    <div className="min-w-0">
                      <div className="flex items-baseline gap-1.5">
                        <p className="truncate text-sm font-bold">{u.name}</p>
                        {u.username && (
                          <span className="truncate text-[0.6rem] text-muted-foreground">{u.username}</span>
                        )}
                      </div>
                      {current && (
                        <p className="truncate text-[0.65rem] text-muted-foreground">
                          Lendo <span className="italic">{current.title}</span>
                        </p>
                      )}
                      {typeof u.booksRead === "number" && u.booksRead > 0 && (
                        <p className="truncate text-[0.6rem] text-muted-foreground/80">
                          {u.booksRead} {u.booksRead === 1 ? "livro lido" : "livros lidos"}
                        </p>
                      )}
                    </div>
                  </Link>
                  <button
                    onClick={() => (following ? unfollowUser(u.id) : followUser(u.id))}
                    className={cn(
                      "flex shrink-0 items-center gap-1 rounded-full px-3 py-2 text-[0.65rem] font-bold uppercase tracking-wider transition-all active:scale-95",
                      following ? "bg-accent/50 text-muted-foreground" : "bg-primary text-primary-foreground"
                    )}
                  >
                    {following ? <UserCheck className="size-3" /> : <UserPlus className="size-3" />}
                    {following ? "Seguindo" : "Seguir"}
                  </button>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </>
  );
}


function ActivitiesMode({ query }: { query: string }) {
  const { activities, reader, isFollowing } = useTg();

  const sorted = useMemo(() => {
    const term = query.trim().toLowerCase();
    const others = activities
      .filter(a => a.userId !== reader.id)
      .filter(a =>
        !term ||
        (a.userName || "").toLowerCase().includes(term) ||
        (a.data?.bookTitle || "").toLowerCase().includes(term) ||
        (a.data?.clubName || "").toLowerCase().includes(term)
      );
    const followed = others.filter(a => isFollowing(a.userId));
    const rest = others.filter(a => !isFollowing(a.userId));
    const byDate = (a: Activity, b: Activity) =>
      new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    return [...followed.sort(byDate), ...rest.sort(byDate)];
  }, [activities, reader.id, isFollowing, query]);

  if (sorted.length === 0) {
    return (
      <div className="px-5 py-16 text-center flex flex-col items-center gap-3">
        <div className="size-16 rounded-full bg-accent/30 flex items-center justify-center">
          <MessageSquare className="size-6 text-muted-foreground/50" />
        </div>
        {query.trim() ? (
          <>
            <p className="text-sm font-bold">Nada encontrado nas atividades</p>
            <p className="text-xs text-muted-foreground">Tente outro nome de leitor, obra ou clube.</p>
          </>
        ) : (
          <>
            <p className="text-sm font-bold">Ainda não há novidades na sua rede.</p>
            <p className="max-w-[16rem] text-xs leading-relaxed text-muted-foreground">
              Siga alguns leitores para acompanhar suas jornadas ou explore o que a comunidade está lendo.
            </p>
            <Link
              to="/descobrir"
              search={{ mode: "leitores" }}
              className="mt-1 rounded-full bg-primary px-4 py-2 text-[0.65rem] font-bold uppercase tracking-wider text-primary-foreground active:scale-95 transition-transform"
            >
              Encontrar leitores
            </Link>
          </>
        )}
      </div>
    );
  }

  return (
    <div className="px-5 mt-5 space-y-3">
      <h2 className="eyebrow">Atividades da comunidade</h2>

      <ul className="space-y-2">
        {sorted.map(a => (
          <li key={a.id} className="rounded-2xl bg-card border border-border/60 p-3">
            <ActivityLine activity={a} following={isFollowing(a.userId)} />
          </li>
        ))}
      </ul>
    </div>
  );
}

function ActivityLine({ activity, following }: { activity: Activity; following: boolean }) {
  const { getBook } = useTg();
  const book = activity.bookId ? getBook(activity.bookId) : undefined;
  const subject = activity.data?.bookTitle || book?.title || "uma obra";

  const icon = () => {
    switch (activity.type) {
      case "started_reading": return <BookOpen className="size-4 text-primary" />;
      case "finished_reading": return <CheckCircle2 className="size-4 text-emerald-500" />;
      case "rated_book": return <Star className="size-4 text-amber-500 fill-amber-500" />;
      case "created_entry": return <NotebookPen className="size-4 text-blue-500" />;
      case "updated_progress": return <BookOpen className="size-4 text-muted-foreground" />;
      case "joined_club":
      case "created_club": return <Users className="size-4 text-purple-500" />;
      case "added_to_library": return <PlusCircle className="size-4 text-primary" />;
      default: return <ChevronRight className="size-4 text-muted-foreground" />;
    }
  };

  const text = () => {
    switch (activity.type) {
      case "started_reading": return <>começou a ler <span className="italic">{subject}</span></>;
      case "finished_reading": return <>terminou de ler <span className="italic">{subject}</span></>;
      case "rated_book": return <>avaliou <span className="italic">{subject}</span> com {activity.data?.rating} estrelas</>;
      case "created_entry": return <>criou uma entrada no Caderno sobre <span className="italic">{subject}</span></>;
      case "updated_progress": return (
        <>
          atualizou o progresso em <span className="italic">{subject}</span>
          {typeof activity.data?.progress === "number" ? ` (pág. ${activity.data.progress})` : ""}
        </>
      );

      case "added_to_library": return <>adicionou <span className="italic">{subject}</span> à biblioteca</>;
      case "joined_club": return <>entrou no clube {activity.data?.clubName || "de leitura"}</>;
      case "created_club": return <>criou o clube {activity.data?.clubName || "de leitura"}</>;
      default: return <>registrou uma atividade</>;
    }
  };

  return (
    <div className="flex gap-3">
      <div className="mt-0.5 size-8 shrink-0 rounded-full bg-accent/40 flex items-center justify-center">{icon()}</div>
      <div className="min-w-0 flex-1">
        <p className="text-xs leading-relaxed text-muted-foreground">
          <Link to="/perfil/$userId" params={{ userId: activity.userId }} className="font-bold text-foreground">
            {activity.userName}
          </Link>{" "}
          {text()}
        </p>
        <div className="mt-1 flex items-center gap-3">
          {following && (
            <span className="text-[0.55rem] font-bold uppercase tracking-widest text-primary">Seguindo</span>
          )}
          {book && (
            <Link
              to="/obra/$bookId"
              params={{ bookId: book.id }}
              search={{ status: "details" }}
              className="text-[0.6rem] font-bold uppercase tracking-widest text-muted-foreground underline"
            >
              Ver obra
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}
