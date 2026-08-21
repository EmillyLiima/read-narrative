import { createFileRoute, useNavigate, Link } from "@tanstack/react-router";
import { ScreenHeader } from "@/components/tg/AppShell";
import { useTg } from "@/lib/tg-store";
import { ArrowLeft, MessageSquare, Send, Users, ShieldAlert, Info, Lock, BookOpen, ChevronRight, MessageCircle, Edit2, Trash2 } from "lucide-react";
import { ClubeAdminView } from "@/components/tg/ClubeAdminView";
import { useState, useMemo, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

export const Route = createFileRoute("/clube/$clubId")({
  component: ClubeView,
});

function DiscussionForm({ initialData, onSubmit }: { initialData?: any, onSubmit: (data: any) => void }) {
  const [data, setData] = useState(initialData || { title: "", text: "", unlockAtPercent: 0 });
  
  return (
    <div className="space-y-4 py-4">
      <div className="space-y-1.5">
        <label className="text-[0.65rem] font-bold uppercase tracking-widest text-muted-foreground ml-1">Título</label>
        <Input 
          value={data.title} 
          onChange={e => setData((d: any) => ({ ...d, title: e.target.value }))}
          placeholder="Ex: Capítulos 1-5"
        />
      </div>
      <div className="space-y-1.5">
        <label className="text-[0.65rem] font-bold uppercase tracking-widest text-muted-foreground ml-1">Descrição</label>
        <Textarea 
          value={data.text} 
          onChange={e => setData((d: any) => ({ ...d, text: e.target.value }))}
          placeholder="Sobre o que vamos conversar?"
        />
      </div>
      <div className="space-y-1.5">
        <label className="text-[0.65rem] font-bold uppercase tracking-widest text-muted-foreground ml-1">Desbloquear em (%)</label>
        <Input 
          type="number"
          min="0"
          max="100"
          value={data.unlockAtPercent} 
          onChange={e => setData((d: any) => ({ ...d, unlockAtPercent: parseInt(e.target.value) || 0 }))}
        />
      </div>
      <Button 
        onClick={() => onSubmit(data)}
        className="w-full rounded-xl py-6 font-bold bg-primary text-primary-foreground"
      >
        Salvar Discussão
      </Button>
    </div>
  );
}

function ClubeView() {
  const { clubId } = Route.useParams();
  const navigate = useNavigate();
  const { clubs, reader, getBook, getUserBook, joinClub, leaveClub, discussions: allDiscussions, comments: allComments, addComment, addDiscussion, updateDiscussion, deleteDiscussion, isAuthenticated } = useTg();
  const club = clubs.find(c => c.id === clubId);
  const book = club ? getBook(club.bookId) : null;
  const userBook = club ? getUserBook(club.bookId) : null;
  const [msg, setMsg] = useState("");
  const [activeTab, setActiveTab] = useState<'chat' | 'discussao'>('chat');
  const [selectedDiscussionId, setSelectedDiscussionId] = useState<string | null>(null);

  useEffect(() => {
    if (!isAuthenticated) {
      navigate({ to: "/auth/login" });
    }
  }, [isAuthenticated, navigate]);

  const discussions = useMemo(() => allDiscussions.filter(d => d.clubId === clubId), [allDiscussions, clubId]);

  if (!isAuthenticated) return null;
  if (!club) return null;

  const userProgress = (book && userBook) ? Math.round((userBook.currentPage / book.pages) * 100) : 0;
  
  if (!club.joined) {
    return (
      <div className="pb-24 min-h-screen bg-background">
        <header className="px-5 pt-8 pb-4 flex items-center justify-between">
          <button onClick={() => navigate({ to: "/clubes" })} className="size-10 flex items-center justify-center rounded-full bg-accent/50">
            <ArrowLeft className="size-5" />
          </button>
        </header>

        <div className="px-5 mt-4 text-center">
          <div className="size-32 rounded-3xl bg-accent mx-auto mb-6 flex items-center justify-center text-primary font-bold text-4xl shadow-md overflow-hidden">
            {club.meta?.cover ? <img src={club.meta.cover} className="size-full object-cover" /> : club.name[0]}
          </div>
          <Badge className="mb-2 bg-primary/10 text-primary border-none">{club.theme}</Badge>
          <h1 className="title-xl text-3xl mb-2">{club.name}</h1>
          <p className="text-sm text-muted-foreground px-10 mb-8">{club.description}</p>
          
          <div className="flex justify-center gap-8 mb-10">
            <div className="text-center">
              <p className="text-xl font-display">{club.members.length}</p>
              <p className="text-[0.6rem] text-muted-foreground uppercase tracking-widest">Membros</p>
            </div>
            <div className="text-center">
              <p className="text-xl font-display">{club.frequency}</p>
              <p className="text-[0.6rem] text-muted-foreground uppercase tracking-widest">Frequência</p>
            </div>
          </div>

          <Button 
            onClick={() => {
              joinClub(club.id);
              toast.success(`Bem-vindo ao ${club.name}!`);
            }}
            className="w-full h-14 rounded-2xl bg-primary text-primary-foreground font-bold text-lg shadow-lg active:scale-95 transition-transform"
          >
            Participar do Clube
          </Button>
        </div>
      </div>
    );
  }

  const [isAdminMode, setIsAdminMode] = useState(false);

  if (isAdminMode && club.adminId === reader.id) {
    return (
      <div className="animate-in fade-in slide-in-from-bottom-4 duration-300">
        <ClubeAdminView club={club} onBack={() => setIsAdminMode(false)} />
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
      <div className="flex px-5 mt-4 gap-6 border-b border-border/30">
        <button 
          onClick={() => setActiveTab('chat')}
          className={`pb-3 text-xs font-bold uppercase tracking-widest transition-all relative ${activeTab === 'chat' ? 'text-primary' : 'text-muted-foreground'}`}
        >
          Conversa
          {activeTab === 'chat' && <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary rounded-full" />}
        </button>
        <button 
          onClick={() => setActiveTab('discussao')}
          className={`pb-3 text-xs font-bold uppercase tracking-widest transition-all relative ${activeTab === 'discussao' ? 'text-primary' : 'text-muted-foreground'}`}
        >
          Discussões
          {activeTab === 'discussao' && <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary rounded-full" />}
        </button>
      </div>

      {activeTab === 'chat' ? (
        <section className="px-5 mt-6 pb-20">
          <div className="rounded-3xl bg-paper p-5 border border-border/50 cover-shadow mb-8">
            <div className="flex items-center gap-3 mb-2">
              <ShieldAlert className="size-4 text-ember" />
              <span className="text-[0.65rem] font-bold uppercase tracking-widest text-ember">Spoiler Protection</span>
            </div>
            <p className="text-[0.7rem] leading-relaxed text-muted-foreground">
              O chat geral é livre. Para falar sobre partes específicas da obra sem estragar a experiência dos outros, use a aba <span className="font-bold text-foreground">Discussões</span>.
            </p>
          </div>

          <div className="space-y-6 mb-24">
            {allComments
              .filter(c => c.discussionId === `club-${clubId}-general`)
              .map(comment => (
                <div key={comment.id} className={cn("flex gap-3", comment.userId === reader.id && "flex-row-reverse")}>
                  <div className={cn(
                    "size-8 rounded-full flex items-center justify-center text-[0.6rem] font-bold shrink-0",
                    comment.userId === reader.id ? "bg-primary/20 text-primary" : "bg-primary/10 text-primary"
                  )}>
                    {comment.authorName[0]}
                  </div>
                  <div className={cn("flex-1", comment.userId === reader.id ? "text-right" : "text-left")}>
                    <div className={cn(
                      "rounded-2xl p-3 inline-block text-left max-w-[85%] border",
                      comment.userId === reader.id 
                        ? "bg-primary text-primary-foreground border-primary" 
                        : "bg-accent/20 border-primary/5"
                    )}>
                      <p className="text-xs leading-relaxed">{comment.text}</p>
                    </div>
                    <span className="text-[0.5rem] text-muted-foreground mt-1 block">
                      {comment.userId === reader.id ? "Você" : comment.authorName} • Agora
                    </span>
                  </div>
                </div>
              ))}
          </div>

          <div className="fixed bottom-20 left-1/2 -translate-x-1/2 w-full max-w-[420px] p-4 bg-background/80 backdrop-blur-md border-t border-border/40 z-50">
            <div className="flex items-end gap-2 bg-accent/20 rounded-2xl p-2 border border-primary/10">
              <Textarea 
                placeholder="Escreva algo no chat geral..." 
                className="min-h-[44px] h-[44px] bg-transparent border-none focus-visible:ring-0 text-xs py-3 resize-none"
                value={msg}
                onChange={(e) => setMsg(e.target.value)}
              />
              <button 
                onClick={() => { 
                  if(msg.trim()) { 
                    addComment(`club-${clubId}-general`, msg.trim());
                    setMsg(""); 
                    toast.success("Mensagem enviada!"); 
                  } 
                }}
                className="size-9 rounded-xl bg-primary text-primary-foreground flex items-center justify-center shrink-0 active:scale-90 transition-transform"
              >
                <Send className="size-4" />
              </button>
            </div>
          </div>
        </section>
      ) : selectedDiscussionId ? (
        <section className="px-5 mt-6 pb-20">
          <button 
            onClick={() => setSelectedDiscussionId(null)}
            className="flex items-center gap-2 text-[0.6rem] font-bold uppercase tracking-widest text-muted-foreground mb-6 hover:text-primary transition-colors"
          >
            <ArrowLeft className="size-3" />
            Voltar para Discussões
          </button>

          {discussions.find(d => d.id === selectedDiscussionId) && (
            <>
              <div className="mb-8">
                <h2 className="title-xl text-lg mb-1">{discussions.find(d => d.id === selectedDiscussionId)?.title}</h2>
                <p className="text-xs text-muted-foreground">{discussions.find(d => d.id === selectedDiscussionId)?.text}</p>
              </div>

              <div className="space-y-6 mb-24">
                {allComments
                  .filter(c => c.discussionId === selectedDiscussionId)
                  .map(comment => (
                    <div key={comment.id} className={cn("flex gap-3", comment.userId === reader.id && "flex-row-reverse")}>
                      <div className={cn(
                        "size-8 rounded-full flex items-center justify-center text-[0.6rem] font-bold shrink-0",
                        comment.userId === reader.id ? "bg-primary/20 text-primary" : "bg-primary/10 text-primary"
                      )}>
                        {comment.authorName[0]}
                      </div>
                      <div className={cn("flex-1", comment.userId === reader.id ? "text-right" : "text-left")}>
                        <div className={cn(
                          "rounded-2xl p-3 inline-block text-left max-w-[85%] border",
                          comment.userId === reader.id 
                            ? "bg-primary text-primary-foreground border-primary" 
                            : "bg-accent/20 border-primary/5"
                        )}>
                          <p className="text-xs leading-relaxed">{comment.text}</p>
                        </div>
                        <span className="text-[0.5rem] text-muted-foreground mt-1 block">
                          {comment.userId === reader.id ? "Você" : comment.authorName} • Agora
                        </span>
                      </div>
                    </div>
                  ))}
              </div>

              <div className="fixed bottom-20 left-1/2 -translate-x-1/2 w-full max-w-[420px] p-4 bg-background/80 backdrop-blur-md border-t border-border/40 z-50">
                <div className="flex items-end gap-2 bg-accent/20 rounded-2xl p-2 border border-primary/10">
                  <Textarea 
                    placeholder="Escreva algo nesta discussão..." 
                    className="min-h-[44px] h-[44px] bg-transparent border-none focus-visible:ring-0 text-xs py-3 resize-none"
                    value={msg}
                    onChange={(e) => setMsg(e.target.value)}
                  />
                  <button 
                    onClick={() => { 
                      if(msg.trim()) { 
                        addComment(selectedDiscussionId, msg.trim());
                        setMsg(""); 
                        toast.success("Mensagem enviada!"); 
                      } 
                    }}
                    className="size-9 rounded-xl bg-primary text-primary-foreground flex items-center justify-center shrink-0 active:scale-90 transition-transform"
                  >
                    <Send className="size-4" />
                  </button>
                </div>
              </div>
            </>
          )}
        </section>
      ) : (
        <section className="px-5 mt-6 space-y-4">
          <div className="bg-accent/10 rounded-3xl p-5 border border-primary/10 mb-6">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <BookOpen className="size-4 text-primary" />
                <p className="text-[0.6rem] font-bold uppercase tracking-widest text-primary">Seu Progresso Atual</p>
              </div>
              <p className="text-xs font-bold text-primary">{Math.round(userProgress)}%</p>
            </div>
            <div className="h-2 bg-primary/10 rounded-full overflow-hidden">
              <div className="h-full bg-primary transition-all duration-700" style={{ width: `${userProgress}%` }} />
            </div>
            <p className="text-[0.55rem] text-muted-foreground mt-3 leading-relaxed">
              {userProgress < 100 
                ? "Continue lendo para desbloquear novas discussões e evitar spoilers." 
                : "Você concluiu a obra! Todas as discussões estão liberadas."}
            </p>
          </div>

          <div className="space-y-3">
            {discussions.length > 0 ? (
              discussions.map((d) => {
                const isLocked = userProgress < d.unlockAtPercent;

                return (
                  <div 
                    key={d.id}
                    onClick={() => {
                      if (!isLocked) {
                        setSelectedDiscussionId(d.id);
                      } else {
                        toast.error(`Acesso bloqueado: Leia até ${d.unlockAtPercent}% para participar.`);
                      }
                    }}
                    className={cn(
                      "flex items-center gap-4 p-4 rounded-2xl border transition-all cursor-pointer",
                      isLocked 
                        ? "bg-paper/50 border-border/30 opacity-70" 
                        : "bg-paper border-border/50 hover:border-primary/30 active:scale-[0.98]"
                    )}
                  >
                    <div className={cn(
                      "size-10 rounded-xl flex items-center justify-center shrink-0 shadow-sm",
                      isLocked ? "bg-accent/40 text-muted-foreground" : "bg-primary text-primary-foreground"
                    )}>
                      {isLocked ? <Lock className="size-4" /> : <MessageCircle className="size-4" />}
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className={cn("text-xs font-bold truncate", isLocked && "text-muted-foreground")}>{d.title}</h3>
                      <div className="flex items-center gap-2 mt-1">
                        {isLocked ? (
                          <Badge variant="outline" className="text-[0.6rem] px-1.5 py-0 border-muted-foreground/30 text-muted-foreground">
                            Bloqueado • {d.unlockAtPercent}%
                          </Badge>
                        ) : (
                          <>
                            <span className="text-[0.6rem] text-muted-foreground font-medium">{d.commentsCount} comentários</span>
                            <span className="size-1 rounded-full bg-border" />
                            <span className="text-[0.6rem] text-primary font-bold">Ativa</span>
                          </>
                        )}
                      </div>
                    </div>
                    {!isLocked && club.adminId === reader.id ? (
                      <div className="flex gap-2" onClick={(e) => e.stopPropagation()}>
                        <Dialog>
                          <DialogTrigger asChild>
                            <button className="size-8 flex items-center justify-center rounded-lg bg-accent/50 text-muted-foreground hover:text-primary transition-colors">
                              <Edit2 className="size-3.5" />
                            </button>
                          </DialogTrigger>
                          <DialogContent className="rounded-3xl w-[90%] max-w-[400px]">
                            <DialogHeader>
                              <DialogTitle className="text-center font-display text-xl">Editar Discussão</DialogTitle>
                            </DialogHeader>
                            <DiscussionForm 
                              initialData={d}
                              onSubmit={(data) => {
                                updateDiscussion(club.id, d.id, data);
                                toast.success("Discussão atualizada!");
                              }} 
                            />
                          </DialogContent>
                        </Dialog>
                        <button 
                          onClick={() => {
                            if(confirm("Excluir esta discussão e todos os seus comentários?")) {
                              deleteDiscussion(club.id, d.id);
                              toast.success("Discussão excluída.");
                            }
                          }}
                          className="size-8 flex items-center justify-center rounded-lg bg-ember/10 text-ember hover:bg-ember/20 transition-colors"
                        >
                          <Trash2 className="size-3.5" />
                        </button>
                      </div>
                    ) : !isLocked && <ChevronRight className="size-4 text-muted-foreground/30" />}
                  </div>
                );
              })
            ) : (
              <div className="text-center py-12 px-8">
                <div className="size-16 rounded-full bg-accent/30 flex items-center justify-center mx-auto mb-4">
                  <MessageSquare className="size-8 text-muted-foreground/40" />
                </div>
                <h3 className="text-sm font-bold text-muted-foreground">Nenhuma discussão iniciada</h3>
                <p className="text-[0.7rem] text-muted-foreground/60 mt-1">O administrador do clube ainda não criou tópicos de discussão.</p>
              </div>
            )}
          </div>
          
          {club.adminId === reader.id && (
            <div className="flex flex-col gap-3">
              <button 
                onClick={() => setIsAdminMode(true)}
                className="w-full flex items-center justify-center gap-2 bg-paper border border-primary/20 text-primary rounded-xl py-4 font-bold hover:bg-primary/5 transition-all active:scale-[0.98]"
              >
                <Info className="size-4" />
                Administrar Clube
              </button>
              
              <Dialog>
                <DialogTrigger asChild>
                  <Button className="w-full flex items-center justify-center gap-2 bg-primary text-primary-foreground rounded-xl py-6 font-bold transition-all active:scale-[0.98]">
                    <MessageCircle className="size-4" />
                    Criar Nova Discussão
                  </Button>
                </DialogTrigger>
                <DialogContent className="rounded-3xl w-[90%] max-w-[400px]">
                  <DialogHeader>
                    <DialogTitle className="text-center font-display text-xl">Nova Discussão</DialogTitle>
                  </DialogHeader>
                  <DiscussionForm 
                    onSubmit={(data) => {
                      addDiscussion(club.id, data);
                      toast.success("Discussão criada com sucesso!");
                    }} 
                  />
                </DialogContent>
              </Dialog>
            </div>
          )}
        </section>
      )}
    </div>
  );
}
