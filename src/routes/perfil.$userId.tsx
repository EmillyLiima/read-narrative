import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { ScreenHeader } from "@/components/tg/AppShell";
import { useTg } from "@/lib/tg-store";
import { useEffect, useMemo } from "react";

import { UserBook, Book, Entry } from "@/lib/tg-data";
import { BookOpen, CheckCircle2, Bookmark, Flame, Calendar, MapPin, ChevronLeft, UserPlus, UserCheck, Heart, MessageSquare } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Cover } from "@/components/tg/BookBits";
import { cn } from "@/lib/utils";
import { toast } from "sonner";


export const Route = createFileRoute("/perfil/$userId")({
  head: ({ params, loaderData }) => {
    // Note: head() doesn't have access to component-level useTg()
    // In a real app, we'd fetch the user in a loader.
    // For now, we'll use generic titles since we can't easily access the user here.
    return {
      meta: [
        { title: "Perfil · Trilha de Leitura" },
        { property: "og:type", content: "profile" },
        { property: "og:title", content: "Perfil · Trilha de Leitura" },
        { property: "og:description", content: "Veja a jornada literária de um leitor no Trilha de Leitura." },
      ],
    };
  },
  component: PerfilPublico,
});


function PerfilPublico() {
  const { userId } = Route.useParams();
  const { users, userBooks, books, entries, activities, followingIds, followUser, unfollowUser, isAuthenticated, hydrated } = useTg();
  const navigate = useNavigate();

  useEffect(() => {
    if (hydrated && !isAuthenticated) {
      navigate({ to: "/auth/login" });
    }
  }, [hydrated, isAuthenticated, navigate]);

  const user = useMemo(() => users.find(u => u.id === userId), [users, userId]);
  const isFollowing = useMemo(() => followingIds.includes(userId), [followingIds, userId]);

  if (!hydrated || !isAuthenticated) return null;


  if (!user) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] px-8 text-center">
        <div className="size-20 rounded-full bg-accent/20 flex items-center justify-center mb-6">
          <BookOpen className="size-10 text-muted-foreground/30" />
        </div>
        <h2 className="title-xl mb-2">Leitor não encontrado</h2>
        <p className="text-sm text-muted-foreground mb-8">O perfil que você está procurando não existe ou é privado.</p>
        <Button asChild className="rounded-2xl h-12 px-8 font-bold bg-primary">
          <Link to="/descobrir" search={{ mode: "leitores" }}>Voltar para Descobrir</Link>
        </Button>
      </div>
    );
  }

  // Derived user data (simulated based on their library/entries)
  const userLibrary = userBooks.filter(ub => ub.bookId.includes(userId) || ['duna', 'kioto', 'farol', 'jardim'].includes(ub.bookId));
  const currentBooks = userLibrary.filter(ub => ub.status === 'lendo');
  const finishedBooks = userLibrary.filter(ub => ub.status === 'lido');
  
  // Calculate total pages from user's public library
  const pagesReadCount = userLibrary.reduce((acc, ub) => {
    const book = books.find(b => b.id === ub.bookId);
    return acc + (ub.status === 'lido' ? (book?.pages || 0) : ub.currentPage);
  }, 0);

  
  const userActivities = activities.filter(act => act.userId === userId);

  return (
    <div className="pb-32 bg-background min-h-screen">
      <div className="relative h-48 bg-accent/30 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-background/80" />
        <Link 
          to="/descobrir"
          search={{ mode: "leitores" }}
          className="absolute top-6 left-5 size-10 rounded-full bg-paper/80 backdrop-blur-sm flex items-center justify-center cover-shadow active:scale-90 transition-transform z-10"
        >
          <ChevronLeft className="size-5 text-foreground" />
        </Link>
      </div>

      <div className="px-5 -mt-16 relative z-10">
        <div className="flex items-end justify-between gap-4 mb-6">
          <div className="size-28 rounded-[2.5rem] bg-paper border-4 border-background p-1 cover-shadow">
            <div className="size-full rounded-[2rem] bg-accent/50 flex items-center justify-center text-2xl font-bold text-primary overflow-hidden">
              {user.avatar ? <img src={user.avatar} className="size-full object-cover" /> : user.name[0]}
            </div>
          </div>
          <Button 
            variant={isFollowing ? "outline" : "default"}
            className={cn(
              "rounded-2xl h-12 font-bold px-8 shadow-md transition-all active:scale-95 mb-2",
              isFollowing ? "bg-accent/30 border-primary/20" : "bg-primary"
            )}
            onClick={() => {
              if (isFollowing) {
                unfollowUser(user.id);
                toast.success(`Você deixou de seguir ${user.name}`);
              } else {
                followUser(user.id);
                toast.success(`Você agora segue ${user.name}`);
              }
            }}
          >
            {isFollowing ? (
              <><UserCheck className="size-4 mr-2" /> Seguindo</>
            ) : (
              <><UserPlus className="size-4 mr-2" /> Seguir</>
            )}
          </Button>
        </div>

        <div className="mb-8">
          <h1 className="title-2xl mb-1">{user.name}</h1>
          <p className="text-sm text-primary font-medium mb-4">{user.username}</p>
          <p className="text-sm text-muted-foreground leading-relaxed max-w-sm">
            {user.bio}
          </p>
          
          <div className="flex items-center gap-6 mt-6">
            <Link to="/seguidores" className="flex flex-col">
              <span className="text-lg font-bold text-foreground">{user.followersCount}</span>
              <span className="text-[0.65rem] text-muted-foreground uppercase tracking-widest font-bold">Seguidores</span>
            </Link>
            <Link to="/seguidores" className="flex flex-col">
              <span className="text-lg font-bold text-foreground">{user.followingCount}</span>
              <span className="text-[0.65rem] text-muted-foreground uppercase tracking-widest font-bold">Seguindo</span>
            </Link>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 gap-3 mb-10">
          <div className="bg-paper border border-border/50 rounded-3xl p-5 cover-shadow">
            <div className="flex items-center gap-3 mb-3">
              <div className="size-8 rounded-xl bg-primary/10 flex items-center justify-center">
                <CheckCircle2 className="size-4 text-primary" />
              </div>
              <span className="text-[0.6rem] font-bold text-muted-foreground uppercase tracking-widest">Lidos</span>
            </div>
            <p className="text-2xl font-bold">{finishedBooks.length}</p>
            <p className="text-[0.6rem] text-muted-foreground mt-1">Livros completados</p>
          </div>
          <div className="bg-paper border border-border/50 rounded-3xl p-5 cover-shadow">
            <div className="flex items-center gap-3 mb-3">
              <div className="size-8 rounded-xl bg-ember/10 flex items-center justify-center">
                <Flame className="size-4 text-ember" />
              </div>
              <span className="text-[0.6rem] font-bold text-muted-foreground uppercase tracking-widest">Páginas</span>
            </div>
            <p className="text-2xl font-bold">{pagesReadCount.toLocaleString('pt-BR')}</p>
            <p className="text-[0.6rem] text-muted-foreground mt-1">Total lido</p>
          </div>
        </div>

        {/* Current Reading */}
        <section className="mb-10">
          <h2 className="eyebrow uppercase tracking-[0.2em] mb-4">Lendo agora</h2>
          <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide -mx-5 px-5">
             {currentBooks.length > 0 ? (
               currentBooks.map(ub => {
                 const book = books.find(b => b.id === ub.bookId);
                 if (!book) return null;
                 return (
                   <div key={ub.bookId} className="flex flex-col gap-2 shrink-0 w-32">
                     <Cover book={book} className="w-32 cover-shadow" />
                     <p className="text-[0.7rem] font-bold truncate leading-tight mt-1">{book.title}</p>
                   </div>
                 );
               })
             ) : (
               <p className="text-[0.7rem] text-muted-foreground italic py-4">Nenhuma leitura ativa pública.</p>
             )}
          </div>
        </section>

        {/* Activity Feed */}
        <section>
          <h2 className="eyebrow uppercase tracking-[0.2em] mb-6">Atividade Literária</h2>
          <div className="space-y-8">
            {userActivities.length > 0 ? (
              userActivities.map(act => (
                <div key={act.id} className="flex gap-4">
                  <div className="size-2 bg-primary/30 rounded-full mt-1.5 shrink-0" />
                  <div className="flex-1">
                    <p className="text-xs text-foreground leading-relaxed">
                      {act.type === 'finished_reading' && <>Terminou a leitura de <span className="font-bold italic">{act.data?.bookTitle}</span></>}
                      {act.type === 'started_reading' && <>Começou a ler <span className="font-bold italic">{act.data?.bookTitle}</span></>}
                      {act.type === 'rated_book' && <>Avaliou <span className="font-bold italic">{act.data?.bookTitle}</span> com {act.data?.rating} estrelas</>}
                      {act.type === 'created_entry' && <>Adicionou uma memória a <span className="font-bold italic">{act.data?.bookTitle}</span></>}
                      {act.type === 'joined_club' && <>Entrou no clube <span className="font-bold">{act.data?.clubName}</span></>}
                    </p>
                    <p className="text-[0.6rem] text-muted-foreground mt-1 uppercase tracking-widest">
                      {new Date(act.createdAt).toLocaleDateString('pt-BR', { day: 'numeric', month: 'long' })}
                    </p>
                  </div>
                </div>
              ))
            ) : (
              <p className="text-[0.7rem] text-muted-foreground italic py-10 text-center bg-paper/30 rounded-3xl border border-dashed border-border/50">
                Nenhuma atividade recente registrada.
              </p>
            )}
          </div>
        </section>
      </div>
    </div>
  );
}
