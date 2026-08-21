import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { ScreenHeader } from "@/components/tg/AppShell";
import { useTg } from "@/lib/tg-store";
import { Flame, Calendar as CalIcon, Trophy } from "lucide-react";
import { useEffect } from "react";


export const Route = createFileRoute("/ofensiva")({
  component: Ofensiva,
});

function Ofensiva() {
  const { reader, isAuthenticated } = useTg();
  const navigate = useNavigate();

  useEffect(() => {
    if (!isAuthenticated) {
      navigate({ to: "/auth/login" });
    }
  }, [isAuthenticated, navigate]);

  if (!isAuthenticated) return null;


  return (
    <div className="min-h-screen bg-accent/10 pb-32">
      <ScreenHeader title="Ofensiva" />
      
      <div className="px-5 pt-8">
        <div className="grid grid-cols-2 gap-4 mb-8">
          <div className="rounded-3xl bg-paper p-6 border border-border/50 shadow-sm">
            <div className="flex items-center gap-2 mb-2 text-ember">
              <Flame className="size-5 fill-ember" />
              <span className="text-[0.65rem] font-bold uppercase tracking-widest">Atual</span>
            </div>
            <div className="text-4xl font-display">{reader.streak}</div>
            <p className="text-[0.7rem] text-muted-foreground mt-1">dias seguidos</p>
          </div>
          
          <div className="rounded-3xl bg-paper p-6 border border-border/50 shadow-sm">
            <div className="flex items-center gap-2 mb-2 text-primary">
              <Trophy className="size-5 fill-primary" />
              <span className="text-[0.65rem] font-bold uppercase tracking-widest">Melhor</span>
            </div>
            <div className="text-4xl font-display">{reader.bestStreak}</div>
            <p className="text-[0.7rem] text-muted-foreground mt-1">seu recorde</p>
          </div>
        </div>

        <div className="rounded-3xl bg-paper p-6 border border-border/50 shadow-sm mb-8">
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-bold">Meta de hoje</h3>
            <span className="text-sm font-bold text-primary">
              {reader.dailyGoalProgress} / {reader.dailyGoal} páginas
            </span>
          </div>
          <div className="h-3 w-full bg-accent/20 rounded-full overflow-hidden">
            <div 
              className="h-full bg-primary rounded-full transition-all"
              style={{ width: `${Math.min(100, (reader.dailyGoalProgress / reader.dailyGoal) * 100)}%` }}
            />
          </div>
        </div>

        <div className="rounded-3xl bg-paper p-6 border border-border/50 shadow-sm">
          <div className="flex items-center gap-2 mb-6 text-muted-foreground">
            <CalIcon className="size-4" />
            <span className="text-[0.7rem] font-bold uppercase tracking-widest">Calendário</span>
          </div>
          <div className="grid grid-cols-7 gap-2">
            {Array.from({ length: 30 }).map((_, i) => (
              <div key={i} className="aspect-square rounded-lg bg-accent/20 flex items-center justify-center text-[0.6rem] font-bold text-muted-foreground">
                {i + 1}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

