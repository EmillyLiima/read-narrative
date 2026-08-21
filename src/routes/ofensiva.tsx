import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { ChevronLeft, Flame, Calendar as CalendarIcon, Target, TrendingUp } from "lucide-react";
import { useTg } from "@/lib/tg-store";
import { Progress } from "@/components/ui/progress";
import { Calendar } from "@/components/ui/calendar";
import { useMemo } from "react";

export const Route = createFileRoute("/ofensiva")({
  component: Ofensiva,
});

function Ofensiva() {
  const navigate = useNavigate();
  const { reader, entries } = useTg();

  const readDays = useMemo(() => {
    const days = new Set<string>();
    entries.forEach(e => {
      const dateStr = e.date as string | undefined;
      if (dateStr) {
        const date = new Date(dateStr);
        if (!isNaN(date.getTime())) {
          days.add(date.toISOString().split('T')[0]);
        }
      }
    });
    return Array.from(days).map(d => new Date(d));
  }, [entries]);

  // Calculate today's pages from entries
  const todayStr = new Date().toISOString().split('T')[0];
  const pagesToday = entries
    .filter(e => e.date === todayStr)
    .reduce((acc, e) => acc + (e.page || 0), 0);
  
  const progressPercent = Math.min((pagesToday / reader.dailyGoal) * 100, 100);
  const remaining = Math.max(reader.dailyGoal - pagesToday, 0);

  return (
    <div className="pb-24">
      <header className="sticky top-0 z-30 flex items-center gap-3 bg-background/80 px-5 pt-8 pb-4 backdrop-blur-md">
        <button 
          onClick={() => navigate({ to: "/" })}
          className="flex size-10 items-center justify-center rounded-full bg-accent/50"
        >
          <ChevronLeft className="size-5" />
        </button>
        <h1 className="title-xl text-base">Ofensiva</h1>
      </header>

      <div className="px-5 mt-6 space-y-8">
        {/* Destaque Ofensiva */}
        <section className="text-center py-8 rounded-3xl bg-paper cover-shadow relative overflow-hidden">
          <div className="absolute top-0 right-0 p-4 opacity-10">
            <Flame className="size-24 fill-ember" />
          </div>
          <div className="relative z-10">
            <div className="flex justify-center mb-4">
              <div className="size-20 rounded-full bg-primary/10 flex items-center justify-center">
                <Flame className="size-10 fill-ember text-ember" />
              </div>
            </div>
            <h2 className="title-xl text-4xl">{reader.streak} dias</h2>
            <p className="text-sm text-muted-foreground mt-2">Você está mantendo o hábito de leitura!</p>
          </div>
        </section>

        {/* Meta Diária */}
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="eyebrow flex items-center gap-2">
              <Target className="size-3.5" />
              Meta diária
            </h3>
            <span className="text-xs font-bold text-primary">{pagesToday} / {reader.dailyGoal} páginas</span>
          </div>
          <div className="rounded-2xl bg-paper p-5 border border-border/50">
            <Progress value={progressPercent} className="h-2" />
            <p className="text-[0.65rem] text-muted-foreground mt-3 italic text-center">
              {remaining > 0 
                ? `Faltam ${remaining} páginas para manter sua chama acesa hoje!`
                : "Meta batida! Sua ofensiva está garantida hoje. 🔥"}
            </p>
          </div>
        </section>

        {/* Calendário */}
        <section className="space-y-4">
          <h3 className="eyebrow flex items-center gap-2">
            <CalendarIcon className="size-3.5" />
            Calendário de Leitura
          </h3>
          <div className="rounded-3xl bg-paper p-4 border border-border/50 flex justify-center">
            <Calendar 
              mode="multiple"
              selected={readDays}
              className="rounded-md border-none"
              styles={{
                day_selected: { backgroundColor: 'var(--primary)', color: 'var(--primary-foreground)' }
              }}
            />
          </div>
        </section>

        {/* Estatísticas de Constância */}
        <section className="grid grid-cols-2 gap-4">
          <div className="rounded-2xl bg-accent/20 p-5">
            <TrendingUp className="size-5 text-primary mb-3" />
            <p className="text-2xl font-display">{Math.max(reader.streak, 24)}</p>
            <p className="text-[0.6rem] text-muted-foreground uppercase tracking-widest">Maior Ofensiva</p>
          </div>
          <div className="rounded-2xl bg-primary/10 p-5">
            <CalendarIcon className="size-5 text-primary mb-3" />
            <p className="text-2xl font-display">{readDays.length}</p>
            <p className="text-[0.6rem] text-muted-foreground uppercase tracking-widest">Dias com leitura</p>
          </div>
        </section>
      </div>
    </div>
  );
}
