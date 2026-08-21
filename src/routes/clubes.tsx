import { createFileRoute, useNavigate, Link } from "@tanstack/react-router";
import { ScreenHeader } from "@/components/tg/AppShell";
import { useTg } from "@/lib/tg-store";
import { Plus, Users, Search, Info, Lock, ChevronRight, MessageSquare, BookOpen } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";

export const Route = createFileRoute("/clubes")({
  component: Clubes,
});

function Clubes() {
  const navigate = useNavigate();
  const { clubs, reader } = useTg();
  const joinedClubs = clubs.filter(c => c.joined);
  const otherClubs = clubs.filter(c => !c.joined);

  return (
    <div className="pb-24">
      <ScreenHeader 
        title="Clubes" 
        subtitle="Leitura Coletiva" 
        right={
          <button className="flex size-10 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg active:scale-95 transition-transform">
            <Plus className="size-5" />
          </button>
        }
      />

      <div className="px-5 mt-4">
        <div className="relative mb-8">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
          <Input placeholder="Buscar clubes ou temas..." className="pl-11 h-12 rounded-2xl bg-paper border-border/50" />
        </div>

        {/* Meus Clubes */}
        <section className="mb-10">
          <div className="flex items-center justify-between mb-4">
            <h2 className="eyebrow">Meus clubes</h2>
            <Badge variant="outline" className="text-[0.6rem] border-primary/20 text-primary">{joinedClubs.length}</Badge>
          </div>
          <div className="space-y-4">
            {joinedClubs.map(club => (
              <div key={club.id} className="rounded-3xl bg-paper p-6 border border-border/50 cover-shadow">
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="title-xl text-xl leading-tight">{club.name}</h3>
                    <p className="text-xs text-muted-foreground mt-1">{club.theme}</p>
                  </div>
                  <div className="flex -space-x-2">
                    {club.members.slice(0, 4).map((m, i) => (
                      <div key={i} className="size-8 rounded-full border-2 border-paper bg-accent flex items-center justify-center text-[0.6rem] font-bold">
                        {m.name[0]}
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-8 p-4 rounded-2xl bg-accent/20 border border-primary/5">
                  <div className="flex items-center gap-3">
                    <div className="size-10 rounded-xl bg-paper flex items-center justify-center shadow-sm">
                      <BookOpen className="size-5 text-primary" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-[0.6rem] text-muted-foreground uppercase tracking-widest font-bold">Lendo agora</p>
                      <p className="text-sm font-bold truncate">Duna</p>
                    </div>
                    <div className="text-right">
                      <p className="text-xs font-bold text-primary">53%</p>
                      <p className="text-[0.6rem] text-muted-foreground uppercase">Média</p>
                    </div>
                  </div>
                </div>

                <Button className="w-full mt-6 bg-primary text-primary-foreground rounded-xl py-5" onClick={() => navigate({ to: `/clube/${club.id}` })}>
                  Entrar no Clube
                </Button>
              </div>
            ))}
          </div>
        </section>

        {/* Descobrir Clubes */}
        <section>
          <h2 className="eyebrow mb-4">Descobrir novos mundos</h2>
          <div className="grid gap-3">
            {otherClubs.map(club => (
              <div key={club.id} className="flex items-center gap-4 p-4 rounded-2xl bg-paper border border-border/50 active:scale-[0.98] transition-transform">
                <div className="size-14 rounded-2xl bg-accent flex items-center justify-center text-primary font-bold text-xl">
                  {club.name[0]}
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="text-sm font-bold truncate">{club.name}</h3>
                  <p className="text-[0.65rem] text-muted-foreground line-clamp-1">{club.description}</p>
                  <div className="flex items-center gap-2 mt-1.5">
                    <Users className="size-3 text-muted-foreground" />
                    <span className="text-[0.6rem] text-muted-foreground font-medium">{club.members.length} membros</span>
                  </div>
                </div>
                <ChevronRight className="size-4 text-muted-foreground/40" />
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
