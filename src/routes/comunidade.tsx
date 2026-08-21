import { createFileRoute, Link } from "@tanstack/react-router";
import { ScreenHeader } from "@/components/tg/AppShell";
import { useTg } from "@/lib/tg-store";
import { communityFeed } from "@/lib/tg-data";
import { MessageSquare, Users, ChevronRight } from "lucide-react";





export const Route = createFileRoute("/comunidade")({
  head: () => ({
    meta: [
      { title: "Comunidade · Trilha de Leitura" },
      { name: "description", content: "Conecte-se com outros leitores e participe de clubes." },
      { property: "og:title", content: "Comunidade · Trilha de Leitura" },
      { property: "og:description", content: "Espaço social focado exclusivamente em leitura." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Comunidade,
});

function Comunidade() {
  const { clubs, discussions, followingIds } = useTg();
  const joinedClubs = clubs.filter(c => c.joined);
  const otherClubs = clubs.filter(c => !c.joined);
  
  // Real activities would filter by followingIds, for now we simulate filtering seed data
  const filteredFeed = communityFeed.filter(item => {
    // Simulate real follow logic: only show items from u1, u2 or items related to joined clubs
    return true; 
  });

  return (
    <div className="pb-10">
      <ScreenHeader title="Comunidade" subtitle="Leitores e Histórias" />

      {/* Seus Clubes */}
      <section className="mt-6 px-5">
        <h2 className="eyebrow mb-4">Seus clubes</h2>
        {joinedClubs.length > 0 ? (
          <div className="space-y-4">
            {joinedClubs.map(club => (
              <div key={club.id} className="rounded-3xl bg-paper p-5 border border-border/50 cover-shadow">
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="title-xl text-lg">{club.name}</h3>
                    <p className="text-xs text-muted-foreground mt-0.5">{club.theme}</p>
                  </div>
                  <div className="flex -space-x-2">
                    {club.members.slice(0, 3).map((m, i) => (
                      <div key={i} className="size-6 rounded-full border-2 border-paper bg-accent flex items-center justify-center text-[0.5rem] font-bold">
                        {m.name[0]}
                      </div>
                    ))}
                    {club.members.length > 3 && (
                      <div className="size-6 rounded-full border-2 border-paper bg-muted flex items-center justify-center text-[0.5rem] text-muted-foreground">
                        +{club.members.length - 3}
                      </div>
                    )}
                  </div>
                </div>

                <div className="mt-6 space-y-3">
                  <p className="text-[0.65rem] text-muted-foreground uppercase tracking-widest font-semibold">Discussões ativas</p>
                  {discussions.filter(d => d.clubId === club.id).slice(0, 2).map(disc => (
                    <div key={disc.id} className="flex items-center justify-between p-3 rounded-xl bg-accent/30 group active:bg-accent/50">
                      <div className="flex items-center gap-3">
                        <MessageSquare className="size-4 text-primary" />
                        <span className="text-xs font-medium">{disc.title}</span>
                      </div>
                      <ChevronRight className="size-4 text-muted-foreground opacity-50 group-active:opacity-100" />
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border-2 border-dashed border-muted p-8 text-center">
            <p className="text-sm text-muted-foreground">Você ainda não participa de nenhum clube.</p>
          </div>
        )}
      </section>

      {/* Descobrir Clubes */}
      <section className="mt-10 px-5">
        <h2 className="eyebrow mb-4">Descobrir clubes</h2>
        <div className="space-y-3">
          {otherClubs.map(club => (
            <Link 
              key={club.id} 
              to="/clubes"
              className="flex items-center gap-4 p-4 rounded-2xl bg-accent/10 border border-transparent active:border-primary/20 transition-colors"
            >
              <div className="size-12 rounded-2xl bg-primary/5 flex items-center justify-center">
                <Users className="size-6 text-primary" />
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="text-sm font-bold truncate">{club.name}</h3>
                <p className="text-[0.65rem] text-muted-foreground truncate">{club.description}</p>
              </div>
              <ChevronRight className="size-4 text-muted-foreground opacity-50" />
            </Link>
          ))}
          <Link to="/clubes" className="flex items-center justify-center py-4 text-[0.65rem] text-primary font-bold uppercase tracking-widest hover:underline">
            Ver todos os clubes
          </Link>

        </div>
      </section>

      {/* Feed Social Minimalista */}
      <section className="mt-10 px-5">
        <div className="flex items-center justify-between mb-4">
          <h2 className="eyebrow">Atividade da rede</h2>
          <button className="text-[0.65rem] text-primary font-bold uppercase tracking-widest">+ Seguir leitores</button>
        </div>
        <div className="space-y-6">
          {filteredFeed.map((item, i) => (
            <div key={i} className="flex gap-4 group">
              <Link to="/perfil" className="size-10 rounded-full bg-accent/50 shrink-0 flex items-center justify-center text-xs font-bold text-primary">
                {item.name[0]}
              </Link>
              <div className="flex-1 border-b border-border/40 pb-5">
                <div className="flex items-center justify-between">
                  <Link to="/perfil" className="text-xs font-bold hover:underline">{item.name}</Link>
                  <span className="text-[0.6rem] text-muted-foreground">{item.when}</span>
                </div>
                <p className="text-xs text-muted-foreground mt-0.5">
                  {item.action} <span className="font-semibold text-foreground italic">{item.subject}</span>
                </p>
                {item.content && (
                  <div className="mt-3 p-3 rounded-xl bg-paper/50 border border-border/30 italic hand text-sm">
                    "{item.content}"
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
}
