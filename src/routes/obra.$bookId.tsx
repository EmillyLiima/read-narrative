import { createFileRoute, Link, useNavigate, useSearch } from "@tanstack/react-router";
import { 
  ChevronLeft, 
  BookOpen, 
  NotebookPen, 
  Quote, 
  Camera, 
  Sparkles, 
  MessageSquare,
  Users,
  Star,
  Plus,
  Minus,
  CheckCircle2,
  Clock,
  MoreVertical,
  LayoutGrid
} from "lucide-react";
import { useTg } from "@/lib/tg-store";
import { Cover, ProgressBar, Stars } from "@/components/tg/BookBits";
import { percent, entryLabel, formatDate, type BookStatus, statusLabel } from "@/lib/tg-data";
import { cn } from "@/lib/utils";
import { useState, useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export const Route = createFileRoute("/obra/$bookId")({
  validateSearch: (search: Record<string, unknown>): { status?: 'reading' | 'details' | 'journal' } => {
    return {
      status: (search['status'] as 'reading' | 'details' | 'journal') || undefined,
    };
  },
  component: PaginaDaObra,
});

function PaginaDaObra() {
  const { bookId } = Route.useParams();
  const search = Route.useSearch();
  const { getBook, getUserBook, entriesFor, updateProgress, setStatus, rate, addToLibrary, isAuthenticated, reader: currentUser } = useTg();
  const book = getBook(bookId);
  const userBook = getUserBook(bookId);
  const entries = entriesFor(bookId);
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState<'reading' | 'details' | 'journal'>(search.status || 'details');
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isAuthenticated) {
      navigate({ to: "/auth/login" });
    }
  }, [isAuthenticated, navigate]);

  // Sync tab with search param if changed externally
  useEffect(() => {
    if (search.status && search.status !== activeTab) {
      setActiveTab(search.status);
    }
  }, [search.status, activeTab]);

  if (!isAuthenticated) return null;

  if (!book) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center p-8 text-center">
        <p className="text-muted-foreground">Obra não encontrada.</p>
        <Link to="/biblioteca" className="mt-4 font-medium text-primary underline">Voltar para biblioteca</Link>
      </div>
    );
  }

  const p = userBook ? percent(book.pages, userBook.currentPage) : 0;

  const handleTabChange = (tab: 'reading' | 'details' | 'journal') => {
    setActiveTab(tab);
    navigate({ search: { status: tab } as any, replace: true });
  };

  return (
    <div className="pb-24">
      {/* Header Fixo/Flutuante Simples */}
      <header className="sticky top-0 z-30 flex items-center gap-3 bg-background/80 px-5 pt-8 pb-4 backdrop-blur-md">
        <button 
          onClick={() => navigate({ to: "/biblioteca" })}
          className="flex size-10 items-center justify-center rounded-full bg-accent/50"
        >
          <ChevronLeft className="size-5" />
        </button>
        <h1 className="title-xl truncate text-base">{book.title}</h1>
      </header>

      {/* Hero da Obra */}
      <section className="px-5 pt-4">
        <div className="flex gap-6">
          <Cover book={book} className="w-32 shrink-0" eager />
          <div className="flex flex-1 flex-col justify-center">
            <h2 className="title-xl text-2xl text-foreground leading-tight">{book.title}</h2>
            <p className="text-muted-foreground mt-1">{book.author}</p>
            <div className="mt-3 flex flex-wrap gap-2">
              <span className="eyebrow bg-accent/50 px-2 py-0.5 rounded text-[0.6rem]">{book.kind}</span>
              <span className="eyebrow bg-accent/50 px-2 py-0.5 rounded text-[0.6rem]">{book.genre}</span>
            </div>
            
            {userBook?.status === "lido" && (
              <div className="mt-4">
                <Stars value={userBook.rating || 0} onChange={(v) => rate(book.id, v)} size={20} />
              </div>
            )}
          </div>
        </div>
        
        {book.synopsis && (
          <p className="mt-6 text-sm leading-relaxed text-muted-foreground italic">
            "{book.synopsis}"
          </p>
        )}
      </section>

      {/* Adicionar à Biblioteca se não estiver */}
      {!userBook && (
        <section className="mt-8 px-5">
           <button 
            onClick={() => addToLibrary(book.id, 'quero-ler')}
            className="w-full py-4 rounded-2xl bg-primary text-primary-foreground font-bold shadow-lg active:scale-95 transition-transform"
           >
             Adicionar à Biblioteca
           </button>
        </section>
      )}

      {/* Progresso e Controles */}
      {userBook && (
        <section className="mt-8 px-5">
          <div className="rounded-3xl bg-paper p-6 cover-shadow">
            <div className="flex items-center justify-between mb-4">
              <h3 className="eyebrow">Seu progresso</h3>
              <span className="text-sm font-display">{p}% concluído</span>
            </div>
            
            <ProgressBar 
              value={p} 
              className="h-2" 
              onChange={(newPercent) => {
                const newPage = Math.round((newPercent / 100) * book.pages);
                updateProgress(book.id, newPage);
              }}
            />
            <p className="mt-2 text-[0.6rem] text-muted-foreground italic text-center opacity-60">
              Toque ou arraste para atualizar
            </p>
            
            <div className="mt-6 flex items-center justify-between">
              <div className="flex items-center gap-4">
                <button 
                  onClick={() => updateProgress(book.id, userBook.currentPage - 1)}
                  className="size-10 flex items-center justify-center rounded-full bg-accent active:scale-90 transition-transform"
                >
                  <Minus className="size-4" />
                </button>
                <div className="text-center">
                  <p className="text-lg font-display">{userBook.currentPage}</p>
                  <p className="text-[0.65rem] text-muted-foreground uppercase tracking-widest">de {book.pages}</p>
                </div>
                <button 
                  onClick={() => updateProgress(book.id, userBook.currentPage + 1)}
                  className="size-10 flex items-center justify-center rounded-full bg-accent active:scale-90 transition-transform"
                >
                  <Plus className="size-4" />
                </button>
              </div>
              
              <button 
                onClick={() => setStatus(book.id, userBook.status === 'lido' ? 'lendo' : 'lido')}
                className="flex items-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-xs font-bold text-primary-foreground active:scale-95 transition-transform"
              >
                <BookOpen className="size-3.5" />
                {userBook.status === 'lido' ? 'Relendo' : 'Concluir'}
              </button>
            </div>
          </div>
        </section>
      )}

      {/* Caderno de Leitura / Linha do Tempo */}
      <section className="mt-12 px-5">
        <div className="flex flex-col gap-6 mb-8">
           <div className="flex items-center justify-between">
             <div className="space-y-1">
               <h3 className="title-xl text-xl">Caderno de leitura</h3>
               <p className="text-[0.6rem] eyebrow">Memórias, notas e sentimentos</p>
             </div>
             <Link to="/novo-registro" search={{ bookId: book.id }} className="flex size-12 items-center justify-center rounded-[1.5rem] bg-primary text-primary-foreground shadow-lg shadow-primary/20 active:scale-95 transition-transform">
               <Plus className="size-6" />
             </Link>
           </div>
           
           <div className="flex items-center gap-6 p-4 rounded-[2rem] bg-accent/20 border border-border/30">
              <div className="size-16 shrink-0 rounded-xl overflow-hidden shadow-sm rotate-2">
                 {book.cover ? <img src={book.cover} className="size-full object-cover" /> : <div className="size-full bg-muted" />}
              </div>
              <div className="flex-1">
                 <p className="text-sm font-display truncate">{book.title}</p>
                 <p className="text-[0.6rem] text-muted-foreground uppercase tracking-widest mt-1">{book.author}</p>
                 <div className="flex items-center gap-2 mt-2">
                    <ProgressBar value={p} className="h-1 flex-1" />
                    <span className="text-[0.6rem] font-bold">{p}%</span>
                 </div>
              </div>
           </div>
        </div>

        {/* Seletor Visual de Novo Registro */}
        <div className="no-scrollbar -mx-5 flex gap-4 overflow-x-auto px-5 mb-10">
          {[
            { kind: "memoria", icon: Sparkles, label: "Memória", color: "bg-ember/10 text-ember" },
            { kind: "resenha", icon: Star, label: "Resenha", color: "bg-primary/10 text-primary" },
            { kind: "citacao", icon: Quote, label: "Citação", color: "bg-accent text-primary" },
            { kind: "foto", icon: Camera, label: "Foto", color: "bg-accent/50 text-primary" },
            { kind: "nota", icon: NotebookPen, label: "Nota", color: "bg-paper border border-border/40 text-muted-foreground" },
          ].map((item) => (
            <Link 
              key={item.kind}
              to="/novo-registro"
              search={{ bookId: book.id }}
              className="flex min-w-[90px] flex-col items-center gap-3 rounded-[2rem] bg-paper border border-border/30 p-4 soft-shadow active:scale-95 transition-all"
            >
              <div className={cn("size-10 rounded-2xl flex items-center justify-center", item.color)}>
                <item.icon className="size-5" />
              </div>
              <span className="text-[0.65rem] font-bold uppercase tracking-widest">{item.label}</span>
            </Link>
          ))}
        </div>

        {/* Timeline do Sketchbook */}
        <div className="space-y-12 relative pb-10">
          {/* Linha da timeline estilo costura/tracejado */}
          <div className="absolute left-[15px] top-2 bottom-0 w-[2px] bg-border/30 border-l border-dashed border-primary/20" />
          
          {entries.length === 0 ? (
            <div className="pl-10 py-10 text-sm text-muted-foreground italic sketchbook-paper rounded-[2rem] border border-dashed border-border/40 m-2">
              Seu diário para esta obra está vazio. Adicione sua primeira memória!
            </div>
          ) : (
            entries.map((entry, index) => (
              <div key={entry.id} className={cn(
                "relative pl-10 animate-in fade-in slide-in-from-left-4 duration-500",
                index % 2 === 0 ? "pr-2" : "pr-6"
              )} style={{ animationDelay: `${index * 100}ms` }}>
                {/* Ponto da timeline - Pequeno marcador */}
                <div className="absolute left-0 top-6 size-8 -translate-x-1/2 rounded-full border-2 border-background bg-accent flex items-center justify-center shadow-sm z-20">
                   <div className="size-2 rounded-full bg-primary" />
                </div>
                
                <div className={cn(
                  "flex flex-col gap-2 group transition-all",
                  index % 2 !== 0 && "-rotate-1"
                )}>
                  <div className="flex items-center justify-between px-2">
                    <span className="eyebrow text-[0.6rem] opacity-60">{formatDate(entry.date)}</span>
                    <div className="h-px bg-border/20 flex-1 mx-4" />
                    <span className="text-[0.6rem] font-bold uppercase tracking-widest text-primary/50">{entryLabel[entry.kind]}</span>
                  </div>

                  <div className={cn(
                    "rounded-[2.5rem] p-8 border border-border/40 soft-shadow relative overflow-hidden sketchbook-paper transition-all group-active:scale-[0.99] group-active:rotate-0",
                    entry.kind === 'resenha' ? 'ring-2 ring-primary/10 bg-primary/5' : 'bg-paper/80',
                    index % 2 === 0 ? "rotate-1" : "-rotate-1"
                  )}>
                    {/* Decoração Scrapbook - Canto de página ou clip */}
                    <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-bl from-accent/20 to-transparent pointer-events-none" />
                    {index % 3 === 0 && <div className="absolute top-4 left-1/2 -translate-x-1/2 w-12 h-4 bg-primary/10 rotate-2 pointer-events-none opacity-40 shadow-sm" title="fita adesiva" />}

                    {entry.kind === 'resenha' && entry.rating && (
                      <div className="mb-4 flex flex-col gap-1 relative z-10">
                        <p className="eyebrow text-[0.5rem]">Minha avaliação</p>
                        <Stars value={entry.rating} size={14} />
                      </div>
                    )}

                    <div className={cn(
                      "text-sm leading-relaxed text-foreground relative z-10",
                      (entry.kind === "citacao" || entry.styles?.isQuote) && "hand italic text-xl",
                      entry.styles?.bold && "font-bold",
                      entry.styles?.italic && "italic",
                      entry.styles?.isHeading && "font-display text-2xl leading-tight mb-3 text-primary",
                      entry.styles?.isList && "list-disc pl-6 space-y-1"
                    )}>
                      {entry.text}
                    </div>

                    {entry.images && entry.images.length > 0 && (
                      <div className={cn(
                        "mt-6 grid gap-4 relative z-10",
                        entry.images.length > 1 ? "grid-cols-2" : "grid-cols-1"
                      )}>
                        {entry.images.map((img, i) => (
                          <div key={i} className={cn(
                            "relative aspect-square rounded-2xl overflow-hidden border-4 border-white shadow-md transition-transform hover:scale-105 hover:rotate-0",
                            i % 2 === 0 ? "rotate-3" : "-rotate-3"
                          )}>
                            <img src={img} className="size-full object-cover" alt="Memória visual" />
                          </div>
                        ))}
                      </div>
                    )}

                    {entry.stickers && entry.stickers.length > 0 && (
                      <div className="mt-6 flex flex-wrap gap-3 relative z-10">
                        {entry.stickers.map((s, i) => (
                          <span key={i} className="text-3xl drop-shadow-md animate-in zoom-in-50 duration-500 hover:scale-125 transition-transform" style={{ 
                            animationDelay: `${i * 100}ms`,
                            transform: `rotate(${((i % 5) - 2) * 10}deg)`
                          }}>{s}</span>
                        ))}
                      </div>
                    )}

                    {entry.page && (
                      <div className="mt-8 flex items-center justify-end gap-3 relative z-10 opacity-30 italic">
                         <span className="text-[0.6rem] font-display">pág. {entry.page}</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </section>

      {/* Comunidade e Clubes */}
      <section className="mt-12 px-5">
        <h3 className="eyebrow mb-6">Discussões e Clubes</h3>
        <div className="space-y-4">
          <Link to="/clubes" className="flex items-center gap-4 rounded-2xl bg-accent/20 p-4 border border-border/30 active:scale-[0.98] transition-transform">
            <div className="size-10 rounded-xl bg-primary/10 flex items-center justify-center">
              <Users className="size-5 text-primary" />
            </div>
            <div className="flex-1">
              <p className="text-sm font-medium">Clube da Fantasia</p>
              <p className="text-[0.65rem] text-muted-foreground">12 membros ativos nesta obra</p>
            </div>
            <ChevronLeft className="size-4 rotate-180 text-muted-foreground" />
          </Link>

          
          <div className="flex items-center gap-4 rounded-2xl bg-accent/10 p-4 opacity-70">
            <div className="size-10 rounded-xl bg-muted/20 flex items-center justify-center">
              <MessageSquare className="size-5 text-muted-foreground" />
            </div>
            <div className="flex-1">
              <p className="text-sm font-medium text-muted-foreground">Discussão do Capítulo 15</p>
              <p className="text-[0.65rem] text-muted-foreground">Bloqueado · Avance para desbloquear</p>
            </div>
            <div className="size-2 rounded-full bg-border" />
          </div>
        </div>
      </section>
    </div>
  );
}
