import { createFileRoute, useNavigate, Link } from "@tanstack/react-router";
import { ScreenHeader } from "@/components/tg/AppShell";
import { useTg } from "@/lib/tg-store";
import { ArrowLeft, MessageSquare, Send, Users, ShieldAlert, Info, Lock, BookOpen, ChevronRight } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/clube/$clubId")({
  component: ClubeView,
});

function ClubeView() {
  const { clubId } = Route.useParams();
  const navigate = useNavigate();
  const { clubs, reader, getBook, getUserBook, toggleClub, discussions: allDiscussions } = useTg();
  const discussions = allDiscussions.filter(d => d.clubId === clubId);
  const club = clubs.find(c => c.id === clubId);
  const book = club ? getBook(club.bookId) : null;
  const userBook = club ? getUserBook(club.bookId) : null;
  const [msg, setMsg] = useState("");
  const [activeTab, setActiveTab] = useState<'chat' | 'discussao'>('chat');

  if (!club) return null;

  const userProgress = (book && userBook) ? (userBook.currentPage / book.pages) * 100 : 0;
  
  const discussions = useTg((s) => s.discussions.filter(d => d.clubId === clubId));

  if (!club.joined) {
    return (
      <div className="pb-24 min-h-screen bg-background">
        <header className="px-5 pt-8 pb-4 flex items-center justify-between">
          <button onClick={() => navigate({ to: "/clubes" })} className="size-10 flex items-center justify-center rounded-full bg-accent/50">
            <ArrowLeft className="size-5" />
          </button>
        </header>

        <div className="px-5 mt-4 text-center">
          <div className="size-32 rounded-3xl bg-accent mx-auto mb-6 flex items-center justify-center text-primary font-bold text-4xl shadow-md">
            {club.name[0]}
          </div>
          <h1 className="title-xl text-3xl mb-2">{club.name}</h1>
          <p className="text-sm text-muted-foreground px-10 mb-8">{club.description}</p>
          
          <div className="flex justify-center gap-8 mb-10">
            <div className="text-center">
              <p className="text-xl font-display">{club.members.length}</p>
              <p className="text-[0.6rem] text-muted-foreground uppercase tracking-widest">Membros</p>
            </div>
            <div className="text-center">
              <p className="text-xl font-display">{club.theme}</p>
              <p className="text-[0.6rem] text-muted-foreground uppercase tracking-widest">Tema</p>
            </div>
          </div>

          <Button 
            onClick={() => toggleClub(club.id)}
            className="w-full h-14 rounded-2xl bg-primary text-primary-foreground font-bold text-lg shadow-lg active:scale-95 transition-transform"
          >
            Participar do Clube
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="pb-32">
      <header className="px-5 pt-8 pb-4 flex items-center justify-between">
        <button onClick={() => navigate({ to: "/clubes" })} className="size-10 flex items-center justify-center rounded-full bg-accent/50">
          <ArrowLeft className="size-5" />
        </button>
        <div className="text-center flex-1">
          <h1 className="text-xs font-bold uppercase tracking-[0.2em] line-clamp-1 px-4">{club.name}</h1>
          <p className="text-[0.5rem] text-muted-foreground uppercase tracking-widest mt-0.5">{club.members.length} membros ativos</p>
        </div>
        <button className="size-10 flex items-center justify-center rounded-full bg-accent/50">
          <Info className="size-5" />
        </button>
      </header>

      {/* Tabs */}
      <div className="flex px-5 mt-4 gap-4 border-b border-border/30">
        <button 
          onClick={() => setActiveTab('chat')}
          className={`pb-3 text-xs font-bold uppercase tracking-widest transition-all ${activeTab === 'chat' ? 'text-primary border-b-2 border-primary' : 'text-muted-foreground'}`}
        >
          Conversa
        </button>
        <button 
          onClick={() => setActiveTab('discussao')}
          className={`pb-3 text-xs font-bold uppercase tracking-widest transition-all ${activeTab === 'discussao' ? 'text-primary border-b-2 border-primary' : 'text-muted-foreground'}`}
        >
          Discussões
        </button>
      </div>

      {activeTab === 'chat' ? (
        <section className="px-5 mt-6">
          <div className="rounded-3xl bg-paper p-5 border border-border/50 cover-shadow mb-8">
            <div className="flex items-center gap-3 mb-2">
              <ShieldAlert className="size-4 text-ember" />
              <span className="text-[0.65rem] font-bold uppercase tracking-widest text-ember">Dica de Segurança</span>
            </div>
            <p className="text-[0.7rem] leading-relaxed text-muted-foreground">
              Use a aba <span className="font-bold text-foreground">Discussões</span> para falar sobre capítulos específicos e evitar spoilers indesejados.
            </p>
          </div>

          <div className="space-y-6">
            <div className="flex gap-3">
              <div className="size-8 rounded-full bg-primary/10 flex items-center justify-center text-[0.6rem] font-bold text-primary shrink-0">M</div>
              <div className="flex-1">
                <div className="bg-accent/20 rounded-2xl rounded-tl-none p-3 border border-primary/5">
                  <p className="text-xs leading-relaxed">Alguém mais está chocado com o que aconteceu no final do capítulo 10? Não esperava por aquilo!</p>
                </div>
                <span className="text-[0.5rem] text-muted-foreground mt-1 block">Maria Clara • há 12 min</span>
              </div>
            </div>

            <div className="flex gap-3 flex-row-reverse">
              <div className="size-8 rounded-full bg-primary/20 flex items-center justify-center text-[0.6rem] font-bold text-primary shrink-0">
                {reader.name[0]}
              </div>
              <div className="flex-1 text-right">
                <div className="bg-primary text-primary-foreground rounded-2xl rounded-tr-none p-3 inline-block text-left max-w-[85%]">
                  <p className="text-xs leading-relaxed">Eu também! Tive que parar a leitura por uns minutos pra processar.</p>
                </div>
                <span className="text-[0.5rem] text-muted-foreground mt-1 block">Você • Agora</span>
              </div>
            </div>
          </div>

          <div className="fixed bottom-20 left-1/2 -translate-x-1/2 w-full max-w-[420px] p-4 bg-background/80 backdrop-blur-md border-t border-border/40 z-50">
            <div className="flex items-end gap-2 bg-accent/20 rounded-2xl p-2 border border-primary/10">
              <Textarea 
                placeholder="Escreva algo..." 
                className="min-h-[44px] h-[44px] bg-transparent border-none focus-visible:ring-0 text-xs py-3"
                value={msg}
                onChange={(e) => setMsg(e.target.value)}
              />
              <button 
                onClick={() => { if(msg) { setMsg(""); toast.success("Mensagem enviada!"); } }}
                className="size-9 rounded-xl bg-primary text-primary-foreground flex items-center justify-center shrink-0 active:scale-90 transition-transform"
              >
                <Send className="size-4" />
              </button>
            </div>
          </div>
        </section>
      ) : (
        <section className="px-5 mt-6 space-y-4">
          <div className="bg-accent/10 rounded-2xl p-4 border border-primary/10 mb-6">
            <div className="flex items-center justify-between mb-2">
              <p className="text-[0.6rem] font-bold uppercase tracking-widest text-primary">Seu Progresso</p>
              <p className="text-[0.6rem] font-bold text-primary">{Math.round(userProgress)}%</p>
            </div>
            <div className="h-1.5 bg-primary/10 rounded-full overflow-hidden">
              <div className="h-full bg-primary transition-all duration-500" style={{ width: `${userProgress}%` }} />
            </div>
          </div>

          {discussions.map((d) => {
            const isLocked = userProgress < d.unlockAtPercent;
            return (
              <div 
                key={d.id}
                className={`flex items-center gap-4 p-4 rounded-2xl border transition-all ${isLocked ? 'bg-paper/50 border-border/30 opacity-60' : 'bg-paper border-border/50 active:scale-[0.98] cursor-pointer'}`}
                onClick={() => {
                  if (!isLocked) {
                    navigate({ to: `/clube/${clubId}/discussao/${d.id}` });
                  } else {
                    toast.error(`Você precisa ler ${d.unlockAtPercent}% da obra para acessar esta discussão.`);
                  }
                }}
              >
                <div className={`size-10 rounded-xl flex items-center justify-center shrink-0 ${isLocked ? 'bg-accent/20' : 'bg-primary/10'}`}>
                  {isLocked ? <Lock className="size-4 text-muted-foreground" /> : <MessageSquare className="size-4 text-primary" />}
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="text-xs font-bold truncate">{d.title}</h3>
                  <p className="text-[0.6rem] text-muted-foreground mt-0.5">
                    {isLocked 
                      ? `Desbloqueia em ${d.unlockAtPercent}% da leitura` 
                      : `${d.commentsCount} comentários • Discussão ativa`}
                  </p>
                </div>
                {!isLocked && <ChevronRight className="size-4 text-muted-foreground/40" />}
              </div>
            );
          })}
        </section>
      )}
    </div>
  );
}
