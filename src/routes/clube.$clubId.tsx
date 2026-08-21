import { createFileRoute, useNavigate, Link } from "@tanstack/react-router";
import { ScreenHeader } from "@/components/tg/AppShell";
import { useTg } from "@/lib/tg-store";
import { ArrowLeft, MessageSquare, Send, Users, ShieldAlert } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";

export const Route = createFileRoute("/clube/$clubId")({
  component: ClubeView,
});

function ClubeView() {
  const { clubId } = Route.useParams();
  const navigate = useNavigate();
  const { clubs, reader } = useTg();
  const club = clubs.find(c => c.id === clubId);
  const [msg, setMsg] = useState("");

  if (!club) return null;

  return (
    <div className="pb-24">
      <header className="px-5 pt-8 pb-4 flex items-center justify-between">
        <button onClick={() => navigate({ to: "/clubes" })} className="size-10 flex items-center justify-center rounded-full bg-accent/50">
          <ArrowLeft className="size-5" />
        </button>
        <div className="text-center">
          <h1 className="text-sm font-bold uppercase tracking-[0.2em]">{club.name}</h1>
          <p className="text-[0.6rem] text-muted-foreground uppercase tracking-widest mt-0.5">{club.members.length} membros</p>
        </div>
        <button className="size-10 flex items-center justify-center rounded-full bg-accent/50">
          <Info className="size-5" />
        </button>
      </header>

      <section className="px-5 mt-6">
        <div className="rounded-3xl bg-paper p-6 border border-border/50 cover-shadow mb-8">
          <div className="flex items-center gap-3 mb-4">
            <ShieldAlert className="size-4 text-amber" />
            <span className="text-[0.65rem] font-bold uppercase tracking-widest text-amber">Aviso de Spoilers</span>
          </div>
          <p className="text-sm leading-relaxed text-muted-foreground">
            Este clube está discutindo o capítulo 12 de <span className="italic font-medium text-foreground">Duna</span>. 
            Mantenha as discussões focadas na leitura atual.
          </p>
        </div>

        <div className="space-y-6">
          <div className="flex gap-3">
            <div className="size-8 rounded-full bg-primary/10 flex items-center justify-center text-[0.6rem] font-bold text-primary shrink-0">M</div>
            <div className="flex-1">
              <div className="bg-accent/20 rounded-2xl rounded-tl-none p-3 border border-primary/5">
                <p className="text-xs leading-relaxed">O que vocês acharam da introdução dos Fremen? A descrição do deserto é incrível!</p>
              </div>
              <span className="text-[0.5rem] text-muted-foreground mt-1 block">Maria Clara • há 5 min</span>
            </div>
          </div>

          <div className="flex gap-3 flex-row-reverse">
            <div className="size-8 rounded-full bg-primary/20 flex items-center justify-center text-[0.6rem] font-bold text-primary shrink-0">
              {reader.name[0]}
            </div>
            <div className="flex-1 text-right">
              <div className="bg-primary text-primary-foreground rounded-2xl rounded-tr-none p-3 inline-block text-left max-w-full">
                <p className="text-xs leading-relaxed">Concordo! Herbert consegue passar a sensação de sede só com palavras.</p>
              </div>
              <span className="text-[0.5rem] text-muted-foreground mt-1 block">Você • Agora</span>
            </div>
          </div>
        </div>
      </section>

      <div className="fixed bottom-20 left-1/2 -translate-x-1/2 w-full max-w-[420px] p-4 bg-background border-t border-border/40 z-50">
        <div className="flex items-end gap-2 bg-accent/20 rounded-2xl p-2 border border-primary/10">
          <Textarea 
            placeholder="Escreva algo..." 
            className="min-h-[44px] h-[44px] bg-transparent border-none focus-visible:ring-0 text-xs py-3"
            value={msg}
            onChange={(e) => setMsg(e.target.value)}
          />
          <button className="size-9 rounded-xl bg-primary text-primary-foreground flex items-center justify-center shrink-0 active:scale-90 transition-transform">
            <Send className="size-4" />
          </button>
        </div>
      </div>
    </div>
  );
}

function Info({ className }: { className?: string }) {
  return (
    <svg 
      className={className} 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="2" 
      strokeLinecap="round" 
      strokeLinejoin="round"
    >
      <circle cx="12" cy="12" r="10" />
      <path d="M12 16v-4" />
      <path d="M12 8h.01" />
    </svg>
  );
}
