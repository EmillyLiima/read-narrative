import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { ScreenHeader } from "@/components/tg/AppShell";
import { useTg } from "@/lib/tg-store";
import { User } from "@/lib/tg-data";
import { ChevronLeft, UserPlus, UserCheck, Search, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { cn } from "@/lib/utils";
import { toast } from "sonner";
import { useMemo, useState, useEffect } from "react";

export const Route = createFileRoute("/seguidores")({
  head: () => ({
    meta: [
      { title: "Seguidores · Trilha de Leitura" },
    ],
  }),
  component: Seguidores,
});

function UserRow({ user }: { user: User }) {
  const { followingIds, followUser, unfollowUser } = useTg();
  const isFollowing = followingIds.includes(user.id);

  return (
    <div className="flex items-center gap-4 p-4 rounded-2xl bg-paper border border-border/50 cover-shadow mb-3 animate-in fade-in slide-in-from-bottom-2 duration-300">
      <Link 
        to="/perfil/$userId" 
        params={{ userId: user.id }}
        className="size-12 rounded-full bg-accent/50 flex items-center justify-center text-sm font-bold text-primary overflow-hidden shadow-sm shrink-0"
      >
        {user.avatar ? <img src={user.avatar} className="size-full object-cover" /> : user.name[0]}
      </Link>
      <Link 
        to="/perfil/$userId" 
        params={{ userId: user.id }}
        className="flex-1 min-w-0"
      >
        <h3 className="text-sm font-bold truncate">{user.name}</h3>
        <p className="text-[0.65rem] text-muted-foreground truncate">{user.username}</p>
      </Link>
      <Button 
        size="sm"
        variant={isFollowing ? "outline" : "default"}
        className={cn(
          "rounded-xl h-8 text-[0.65rem] font-bold px-4 shrink-0",
          isFollowing ? "bg-accent/30" : "bg-primary"
        )}
        onClick={(e) => {
          e.preventDefault();
          if (isFollowing) {
            unfollowUser(user.id);
            toast.success(`Você deixou de seguir ${user.name}`);
          } else {
            followUser(user.id);
            toast.success(`Você agora segue ${user.name}`);
          }
        }}
      >
        {isFollowing ? <UserCheck className="size-3" /> : <UserPlus className="size-3" />}
      </Button>
    </div>
  );
}

function Seguidores() {
  const { users, followingIds, isAuthenticated, hydrated } = useTg();
  const [activeTab, setActiveTab] = useState("seguindo");
  const navigate = useNavigate();

  useEffect(() => {
    if (hydrated && !isAuthenticated) {
      navigate({ to: "/auth/login" });
    }
  }, [hydrated, isAuthenticated, navigate]);

  const following = useMemo(() => users.filter(u => followingIds.includes(u.id)), [users, followingIds]);
  // For demo, followers are a subset of other users
  const followers = useMemo(() => users.filter(u => !followingIds.includes(u.id)).slice(0, 2), [users, followingIds]);

  // Todos os hooks acima; guarda de autenticação somente depois deles.
  if (!hydrated || !isAuthenticated) return null;

  return (
    <div className="pb-32 bg-background min-h-screen">
      <div className="px-5 pt-8 pb-4 flex items-center gap-4">
        <button 
          onClick={() => navigate({ to: '/descobrir', search: { mode: 'leitores' } })}
          className="size-10 rounded-full bg-paper flex items-center justify-center cover-shadow active:scale-90 transition-transform"
        >
          <ChevronLeft className="size-5" />
        </button>
        <h1 className="title-xl">Rede social</h1>
      </div>

      <div className="px-5 mt-4">
        <Tabs defaultValue="seguindo" className="w-full" onValueChange={setActiveTab}>
          <TabsList className="grid w-full grid-cols-2 bg-accent/20 rounded-2xl p-1 h-12 mb-8">
            <TabsTrigger 
              value="seguindo" 
              className="rounded-xl font-bold text-xs data-[state=active]:bg-paper data-[state=active]:shadow-sm transition-all"
            >
              Seguindo ({following.length})
            </TabsTrigger>
            <TabsTrigger 
              value="seguidores"
              className="rounded-xl font-bold text-xs data-[state=active]:bg-paper data-[state=active]:shadow-sm transition-all"
            >
              Seguidores ({followers.length})
            </TabsTrigger>
          </TabsList>
          
          <TabsContent value="seguindo" className="mt-0">
            {following.length > 0 ? (
              <div className="space-y-1">
                {following.map(user => (
                  <UserRow key={user.id} user={user} />
                ))}
              </div>
            ) : (
              <div className="text-center py-20 px-8 bg-paper/30 rounded-[2.5rem] border border-dashed border-border/50">
                <Users className="size-10 text-muted-foreground/20 mx-auto mb-4" />
                <p className="text-sm font-bold text-muted-foreground">Você ainda não segue ninguém</p>
                <p className="text-[0.7rem] text-muted-foreground/60 mt-1">Descubra novos leitores na comunidade.</p>
                <Button 
                  asChild
                  className="mt-6 bg-primary text-primary-foreground rounded-2xl h-11 font-bold px-8"
                >
                  <Link to="/descobrir" search={{ mode: "leitores" }}>Explorar</Link>
                </Button>
              </div>
            )}
          </TabsContent>
          
          <TabsContent value="seguidores" className="mt-0">
             <div className="space-y-1">
                {followers.map(user => (
                  <UserRow key={user.id} user={user} />
                ))}
              </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
