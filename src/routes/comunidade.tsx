import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { ScreenHeader } from "@/components/tg/AppShell";
import { useTg } from "@/lib/tg-store";
import { Activity, User, ActivityType } from "@/lib/tg-data";
import { MessageSquare, Users, ChevronRight, Search, Heart, UserPlus, UserCheck, BookOpen, CheckCircle2, Star, PlusCircle } from "lucide-react";
import { useState, useMemo } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

export const Route = createFileRoute("/comunidade")({
  head: () => ({
    meta: [
      { title: "Comunidade · Trilha de Leitura" },
      { name: "description", content: "Conecte-se com outros leitores e acompanhe suas jornadas literárias." },
      { property: "og:title", content: "Comunidade · Trilha de Leitura" },
      { property: "og:description", content: "Espaço social focado exclusivamente em leitura." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Comunidade,
});

function ActivityCard({ activity }: { activity: Activity }) {
  const { getBook, getBook: findBook } = useTg();
  const book = activity.bookId ? findBook(activity.bookId) : null;

  const renderIcon = () => {
    switch (activity.type) {
      case "started_reading": return <BookOpen className="size-4 text-primary" />;
      case "finished_reading": return <CheckCircle2 className="size-4 text-emerald-500" />;
      case "rated_book": return <Star className="size-4 text-amber-500 fill-amber-500" />;
      case "created_entry": return <MessageSquare className="size-4 text-blue-500" />;
      case "joined_club": return <Users className="size-4 text-purple-500" />;
      case "added_to_library": return <PlusCircle className="size-4 text-primary" />;
      default: return <ChevronRight className="size-4 text-muted-foreground" />;
    }
  };

  const renderText = () => {
    const name = <span className="font-bold text-foreground">{activity.userName}</span>;
    const subject = activity.data?.bookTitle || (book?.title) || "uma obra";
    
    switch (activity.type) {
      case "started_reading": return <>{name} começou a ler <span className="italic font-medium">{subject}</span></>;
      case "finished_reading": return <>{name} terminou a leitura de <span className="italic font-medium">{subject}</span></>;
      case "rated_book": return <>{name} avaliou <span className="italic font-medium">{subject}</span> com {activity.data?.rating} estrelas</>;
      case "created_entry": return <>{name} adicionou uma nova memória a <span className="italic font-medium">{subject}</span></>;
      case "joined_club": return <>{name} entrou no clube <span className="font-medium">{activity.data?.clubName || "um novo clube"}</span></>;
      case "added_to_library": return <>{name} adicionou <span className="italic font-medium">{subject}</span> à biblioteca</>;
      case "updated_progress": return <>{name} atualizou o progresso em <span className="italic font-medium">{subject}</span></>;
      default: return <>{name} realizou uma atividade</>;
    }
  };

  const timeAgo = (date: string) => {
    const diff = Date.now() - new Date(date).getTime();
    const minutes = Math.floor(diff / 60000);
    if (minutes < 1) return "agora";
    if (minutes < 60) return `há ${minutes} min`;
    const hours = Math.floor(minutes / 60);
    if (hours < 24) return `há ${hours} h`;
    return new Date(date).toLocaleDateString("pt-BR");
  };

  return (
    <div className="flex gap-4 group">
      <div className="size-10 rounded-full bg-accent/50 shrink-0 flex items-center justify-center text-xs font-bold text-primary overflow-hidden shadow-sm">
        {activity.userAvatar ? <img src={activity.userAvatar} className="size-full object-cover" /> : activity.userName[0]}
      </div>
      <div className="flex-1 border-b border-border/40 pb-5">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            {renderIcon()}
            <p className="text-xs text-muted-foreground leading-relaxed">
              {renderText()}
            </p>
          </div>
          <span className="text-[0.6rem] text-muted-foreground shrink-0">{timeAgo(activity.createdAt)}</span>
        </div>
        
        {activity.type === "created_entry" && activity.data?.text && (
          <div className="mt-3 p-3 rounded-xl bg-paper/50 border border-border/30 italic hand text-sm text-muted-foreground line-clamp-2">
            "{activity.data.text}"
          </div>
        )}

        {book && (activity.type === "started_reading" || activity.type === "finished_reading") && (
          <div className="mt-3 flex items-center gap-3 p-2 rounded-xl bg-accent/10 border border-primary/5">
            <img src={book.cover} className="w-8 aspect-[2/3] object-cover rounded shadow-sm" />
            <div className="flex-1 min-w-0">
              <p className="text-[0.65rem] font-bold truncate">{book.title}</p>
              <p className="text-[0.55rem] text-muted-foreground truncate">{book.author}</p>
            </div>
          </div>
        )}

        <div className="mt-3 flex items-center gap-4">
          <button className="flex items-center gap-1.5 text-[0.65rem] font-bold text-muted-foreground hover:text-primary transition-colors">
            <Heart className="size-3" />
            Curtir
          </button>
        </div>
      </div>
    </div>
  );
}

function UserResultCard({ user }: { user: User }) {
  const { followingIds, followUser, unfollowUser } = useTg();
  const isFollowing = followingIds.includes(user.id);

  return (
    <div className="flex items-center gap-4 p-4 rounded-2xl bg-paper border border-border/50 cover-shadow">
      <div className="size-12 rounded-full bg-accent/50 flex items-center justify-center text-sm font-bold text-primary overflow-hidden shadow-sm">
        {user.avatar ? <img src={user.avatar} className="size-full object-cover" /> : user.name[0]}
      </div>
      <div className="flex-1 min-w-0">
        <h3 className="text-sm font-bold truncate">{user.name}</h3>
        <p className="text-[0.65rem] text-muted-foreground truncate">{user.username}</p>
        <div className="flex items-center gap-3 mt-1">
          <span className="text-[0.6rem] text-muted-foreground">
            <span className="font-bold text-foreground">{user.followersCount}</span> seguidores
          </span>
          <span className="text-[0.6rem] text-muted-foreground">
            <span className="font-bold text-foreground">{user.followingCount}</span> seguindo
          </span>
        </div>
      </div>
      <Button 
        size="sm"
        variant={isFollowing ? "outline" : "default"}
        className={cn(
          "rounded-xl h-8 text-[0.65rem] font-bold px-4",
          isFollowing ? "bg-accent/30" : "bg-primary"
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
          <>
            <UserCheck className="size-3 mr-1.5" />
            Seguindo
          </>
        ) : (
          <>
            <UserPlus className="size-3 mr-1.5" />
            Seguir
          </>
        )}
      </Button>
    </div>
  );
}

function Comunidade() {
  const { activities, users, followingIds } = useTg();
  const [search, setSearch] = useState("");
  const [isSearching, setIsSearching] = useState(false);

  const filteredUsers = useMemo(() => {
    if (!search.trim()) return [];
    const term = search.toLowerCase();
    return users.filter(u => 
      u.name.toLowerCase().includes(term) || 
      u.username.toLowerCase().includes(term)
    );
  }, [search, users]);

  const feed = useMemo(() => {
    // Show activities from followed users or recent public activities
    return activities.filter(act => {
      // Simple logic: show all for now, but in real app we'd prioritize followings
      return true;
    }).sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  }, [activities]);

  return (
    <div className="pb-32 bg-background min-h-screen">
      <ScreenHeader title="Comunidade" subtitle="Acompanhe seus amigos" />

      {/* Busca */}
      <div className="px-5 mt-6">
        <div className="relative group">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground group-focus-within:text-primary transition-colors" />
          <Input 
            placeholder="Buscar leitores por nome ou @username..." 
            className="pl-10 h-12 rounded-2xl bg-paper border-border/50 focus:border-primary/30 transition-all text-sm"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setIsSearching(e.target.value.length > 0);
            }}
          />
        </div>
      </div>

      {isSearching ? (
        <section className="mt-8 px-5 animate-in fade-in slide-in-from-top-4 duration-300">
          <div className="flex items-center justify-between mb-4">
            <h2 className="eyebrow uppercase tracking-[0.2em]">Resultados da busca</h2>
            <div className="flex items-center gap-4">
              <Link to="/seguidores" className="text-[0.65rem] font-bold text-muted-foreground uppercase tracking-widest hover:text-foreground transition-colors">
                Rede Social
              </Link>
              <button 
                onClick={() => { setSearch(""); setIsSearching(false); }}
                className="text-[0.65rem] font-bold text-muted-foreground uppercase tracking-widest hover:text-foreground transition-colors"
              >
                Limpar
              </button>
            </div>
          </div>
          
          <div className="space-y-3">
            {filteredUsers.length > 0 ? (
              filteredUsers.map(user => (
                <UserResultCard key={user.id} user={user} />
              ))
            ) : (
              <div className="text-center py-12 px-8 bg-paper/50 rounded-3xl border border-dashed border-border">
                <p className="text-sm font-bold text-muted-foreground">Nenhum leitor encontrado</p>
                <p className="text-[0.7rem] text-muted-foreground/60 mt-1">Tente buscar por outro nome ou nome de usuário.</p>
              </div>
            )}
          </div>
        </section>
      ) : (
        <>
          {/* Status Seguindo */}
          <section className="mt-8 px-5">
            <h2 className="eyebrow uppercase tracking-[0.2em] mb-4">Seguindo</h2>
            <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide -mx-5 px-5">
            <div className="flex items-center gap-4 overflow-x-auto pb-4 scrollbar-hide -mx-5 px-5">
              <Link 
                to="/seguidores" 
                className="size-14 rounded-full bg-accent/20 border-2 border-dashed border-primary/20 flex items-center justify-center shrink-0 active:scale-95 transition-transform"
              >
                <PlusCircle className="size-6 text-primary" />
              </Link>
              {followingIds.map(id => {
                const user = users.find(u => u.id === id);
                if (!user) return null;
                return (
                  <div key={user.id} className="flex flex-col items-center gap-1.5 shrink-0 animate-in zoom-in duration-300">
                    <Link 
                      to="/perfil/$userId"
                      params={{ userId: user.id }}
                      className="size-14 rounded-full bg-primary/10 p-0.5 border-2 border-primary shadow-sm"
                    >
                      <div className="size-full rounded-full bg-accent/50 flex items-center justify-center text-xs font-bold text-primary overflow-hidden">
                        {user.avatar ? <img src={user.avatar} className="size-full object-cover" /> : user.name[0]}
                      </div>
                    </Link>
                    <span className="text-[0.6rem] font-bold text-muted-foreground truncate w-14 text-center">{user.name.split(' ')[0]}</span>
                  </div>
                );
              })}
              {followingIds.length === 0 && (
                <p className="text-[0.7rem] text-muted-foreground py-4 italic">Você ainda não segue ninguém.</p>
              )}
            </div>
          </section>

          {/* Feed */}
          <section className="mt-6 px-5">
            <h2 className="eyebrow uppercase tracking-[0.2em] mb-6">Atividade Literária</h2>
            <div className="space-y-8">
              {feed.length > 0 ? (
                feed.map(activity => (
                  <ActivityCard key={activity.id} activity={activity} />
                ))
              ) : (
                <div className="text-center py-20 px-8 bg-paper/30 rounded-[2.5rem] border border-dashed border-border/50">
                  <div className="size-16 rounded-full bg-accent/20 flex items-center justify-center mx-auto mb-4">
                    <Users className="size-8 text-muted-foreground/30" />
                  </div>
                  <h3 className="text-sm font-bold text-muted-foreground">Seu espaço de leitura ainda está quieto</h3>
                  <p className="text-[0.7rem] text-muted-foreground/60 mt-2 leading-relaxed">
                    Siga outros leitores para acompanhar suas jornadas, progressos e memórias literárias.
                  </p>
                  <Button 
                    className="mt-6 bg-primary text-primary-foreground rounded-2xl h-12 font-bold px-8 shadow-md"
                    onClick={() => {
                       const el = document.querySelector('input');
                       el?.focus();
                    }}
                  >
                    Encontrar leitores
                  </Button>
                </div>
              )}
            </div>
          </section>
        </>
      )}
    </div>
  );
}
