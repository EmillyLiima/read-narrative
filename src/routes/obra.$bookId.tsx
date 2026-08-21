import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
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
  Minus
} from "lucide-react";
import { useTg } from "@/lib/tg-store";
import { Cover, ProgressBar, Stars } from "@/components/tg/BookBits";
import { percent, entryLabel, formatDate } from "@/lib/tg-data";
import { cn } from "@/lib/utils";


export const Route = createFileRoute("/obra/$bookId")({
  component: PaginaDaObra,
});

function PaginaDaObra() {
  const { bookId } = Route.useParams();
  const { getBook, entriesFor, updateProgress, rate } = useTg();
  const book = getBook(bookId);
  const entries = entriesFor(bookId);
  const navigate = useNavigate();

  if (!book) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center p-8 text-center">
        <p className="text-muted-foreground">Obra não encontrada.</p>
        <Link to="/biblioteca" className="mt-4 font-medium text-primary underline">Voltar para biblioteca</Link>
      </div>
    );
  }

  const p = percent(book);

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
            
            {book.status === "lido" && (
              <div className="mt-4">
                <Stars value={book.rating || 0} onChange={(v) => rate(book.id, v)} size={20} />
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

      {/* Progresso e Controles */}
      <section className="mt-8 px-5">
        <div className="rounded-3xl bg-paper p-6 cover-shadow">
          <div className="flex items-center justify-between mb-4">
            <h3 className="eyebrow">Seu progresso</h3>
            <span className="text-sm font-display">{p}% concluído</span>
          </div>
          
          <ProgressBar value={p} className="h-2" />
          
          <div className="mt-6 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <button 
                onClick={() => updateProgress(book.id, book.currentPage - 1)}
                className="size-10 flex items-center justify-center rounded-full bg-accent active:scale-90 transition-transform"
              >
                <Minus className="size-4" />
              </button>
              <div className="text-center">
                <p className="text-lg font-display">{book.currentPage}</p>
                <p className="text-[0.65rem] text-muted-foreground uppercase tracking-widest">de {book.pages}</p>
              </div>
              <button 
                onClick={() => updateProgress(book.id, book.currentPage + 1)}
                className="size-10 flex items-center justify-center rounded-full bg-accent active:scale-90 transition-transform"
              >
                <Plus className="size-4" />
              </button>
            </div>
            
            <button className="flex items-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-xs font-bold text-primary-foreground active:scale-95 transition-transform">
              <BookOpen className="size-3.5" />
              Continuar
            </button>
          </div>
        </div>
      </section>

      {/* Caderno de Leitura / Linha do Tempo */}
      <section className="mt-10 px-5">
        <div className="flex items-center justify-between mb-6">
          <h3 className="eyebrow">Caderno de leitura</h3>
          <Link to="/novo-registro" search={{ bookId: book.id }} className="flex size-9 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-sm active:scale-95 transition-transform">
            <Plus className="size-5" />
          </Link>

        </div>

        {/* Ações do Caderno */}
        <div className="no-scrollbar -mx-5 flex gap-3 overflow-x-auto px-5 mb-8">
          {[
            { icon: NotebookPen, label: "Nota" },
            { icon: Quote, label: "Citação" },
            { icon: Camera, label: "Foto" },
            { icon: Sparkles, label: "Memória" },
          ].map((item) => (
            <button 
              key={item.label}
              className="flex min-w-[80px] flex-col items-center gap-2 rounded-2xl bg-accent/30 py-3 active:bg-accent/60"
            >
              <item.icon className="size-5 text-primary" />
              <span className="text-[0.65rem] font-medium uppercase tracking-widest">{item.label}</span>
            </button>
          ))}
        </div>

        {/* Registros */}
        <div className="space-y-8 relative">
          {/* Linha da timeline */}
          <div className="absolute left-[15px] top-2 bottom-0 w-px bg-border/50" />
          
          {entries.length === 0 ? (
            <div className="pl-10 py-4 text-sm text-muted-foreground italic">
              Nenhum registro neste caderno ainda. Comece a anotar sua jornada!
            </div>
          ) : (
            entries.map((entry) => (
              <div key={entry.id} className="relative pl-10">
                {/* Ponto da timeline */}
                <div className="absolute left-0 top-1.5 size-[31px] -translate-x-1/2 rounded-full border-4 border-paper bg-accent flex items-center justify-center shadow-sm z-20">
                  {entry.kind === "nota" && <NotebookPen className="size-3 text-primary" />}
                  {entry.kind === "citacao" && <Quote className="size-3 text-primary" />}
                  {entry.kind === "memoria" && <Sparkles className="size-3 text-ember" />}
                  {entry.kind === "resenha" && <Star className="size-3 text-ember" />}
                  {entry.kind === "foto" && <Camera className="size-3 text-primary" />}
                </div>
                
                <div className="flex flex-col gap-1 group">
                  <div className="flex items-center justify-between">
                    <span className="eyebrow text-[0.6rem]">{entryLabel[entry.kind]}</span>
                    <span className="text-[0.65rem] text-muted-foreground">{formatDate(entry.date)}</span>
                  </div>
                    <div className={cn(
                      "rounded-[2rem] p-6 border border-border/40 soft-shadow relative overflow-hidden sketchbook-paper transition-all group-active:scale-[0.98]",
                      entry.kind === 'resenha' ? 'bg-primary/5' : 'bg-paper/80'
                    )}>
                      {/* Decoração de Scrapbook */}
                      <div className="absolute -top-2 -right-2 opacity-10 pointer-events-none rotate-12">
                        {entry.kind === "nota" && <NotebookPen className="size-16" />}
                        {entry.kind === "citacao" && <Quote className="size-16" />}
                        {entry.kind === "memoria" && <Sparkles className="size-16" />}
                        {entry.kind === "resenha" && <Star className="size-16" />}
                      </div>

                      {entry.kind === 'resenha' && entry.rating && (
                        <div className="mb-3 flex justify-between items-start">
                          <Stars value={entry.rating} size={14} />
                          {entry.styles?.isHeading && <div className="h-px bg-primary/20 flex-1 mx-4 mt-2" />}
                        </div>
                      )}

                      <div className={cn(
                        "text-sm leading-relaxed text-foreground relative z-10",
                        (entry.kind === "citacao" || entry.styles?.isQuote) && "hand italic text-lg",
                        entry.styles?.bold && "font-bold",
                        entry.styles?.italic && "italic",
                        entry.styles?.isHeading && "font-display text-xl leading-tight mb-2",
                        entry.styles?.isList && "list-disc pl-5"
                      )}>
                        {entry.text}
                      </div>

                      {entry.images && entry.images.length > 0 && (
                        <div className={cn(
                          "mt-5 grid gap-2 relative z-10",
                          entry.images.length > 1 ? "grid-cols-2" : "grid-cols-1"
                        )}>
                          {entry.images.map((img, i) => (
                            <div key={i} className="relative aspect-square rounded-2xl overflow-hidden border border-border/20 shadow-sm rotate-1 first:-rotate-1">
                              <img src={img} className="size-full object-cover" alt="Registro" />
                            </div>
                          ))}
                        </div>
                      )}

                      {entry.stickers && entry.stickers.length > 0 && (
                        <div className="mt-4 flex flex-wrap gap-2 relative z-10">
                          {entry.stickers.map((s, i) => (
                            <span key={i} className="text-2xl drop-shadow-sm animate-in zoom-in-50 duration-500" style={{ animationDelay: `${i * 100}ms` }}>{s}</span>
                          ))}
                        </div>
                      )}

                      {entry.page && (
                        <div className="mt-5 flex items-center justify-end gap-2 relative z-10 opacity-40">
                           <div className="h-px w-8 bg-current" />
                           <p className="text-[0.6rem] font-bold uppercase tracking-widest">
                             pág. {entry.page}
                           </p>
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
