import { createFileRoute, useNavigate, Link } from "@tanstack/react-router";
import { ScreenHeader } from "@/components/tg/AppShell";
import { useTg } from "@/lib/tg-store";
import { useEffect } from "react";

import { Plus, Users, Search, Info, Lock, ChevronRight, MessageSquare, BookOpen, X, Globe, UserCheck, Calendar } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { useState } from "react";
import { toast } from "sonner";
import { genres, type Club } from "@/lib/tg-data";

export const Route = createFileRoute("/clubes")({
  component: Clubes,
});

function Clubes() {
  const navigate = useNavigate();
  const { clubs, addClub, toggleClub, getBook, isAuthenticated, reader } = useTg();

  useEffect(() => {
    if (!isAuthenticated) {
      navigate({ to: "/auth/login" });
    }
  }, [isAuthenticated, navigate]);

  if (!isAuthenticated) return null;

  const [showCreate, setShowCreate] = useState(false);
  
  const [newClub, setNewClub] = useState({
    name: "",
    theme: genres[0]!,
    description: "",
    bookId: "b1", // Default to first seed book
    frequency: "Semanal",
    isPublic: true,
    memberLimit: 0,
    goal: 100,
    startDate: new Date().toISOString().split('T')[0] as string
  });

  const joinedClubs = clubs.filter(c => c.joined);
  const otherClubs = clubs.filter(c => !c.joined);

  const handleCreateClub = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newClub.name.trim()) {
      toast.error("O nome do clube é obrigatório");
      return;
    }
    const meta: NonNullable<Club["meta"]> = {
      goal: newClub.goal,
      startDate: newClub.startDate,
    };
    if (newClub.memberLimit > 0) {
      meta.memberLimit = newClub.memberLimit;
    }

    const id = addClub({
      name: newClub.name,
      theme: newClub.theme,
      description: newClub.description,
      bookId: newClub.bookId,
      frequency: newClub.frequency,
      isPublic: newClub.isPublic,
      adminId: reader.id, // Current user
      meta: meta
    });
    toast.success("Clube criado com sucesso!");
    setShowCreate(false);
    navigate({ to: `/clube/${id}` });
  };

  if (showCreate) {
    return (
      <div className="pb-10 min-h-screen bg-background">
        <header className="flex h-20 items-center gap-4 px-5">
          <button onClick={() => setShowCreate(false)} className="flex size-10 items-center justify-center rounded-full bg-accent">
            <X className="size-5" />
          </button>
          <h1 className="title-xl">Criar Clube</h1>
        </header>

        <form onSubmit={handleCreateClub} className="space-y-6 px-5">
          <section className="space-y-4">
            <div>
              <label className="eyebrow mb-2 block">Nome do Clube</label>
              <Input 
                value={newClub.name}
                onChange={e => setNewClub({...newClub, name: e.target.value})}
                placeholder="Ex.: Leitores de Duna"
                className="h-12 rounded-xl bg-paper border-border/50"
              />
            </div>
            
            <div>
              <label className="eyebrow mb-2 block">Tema/Gênero</label>
              <select 
                className="h-12 w-full rounded-xl border border-input bg-card px-4 text-sm outline-none"
                value={newClub.theme}
                onChange={e => setNewClub({...newClub, theme: e.target.value})}
              >
                {genres.map(g => <option key={g} value={g}>{g}</option>)}
              </select>
            </div>

            <div>
              <label className="eyebrow mb-2 block">Descrição</label>
              <textarea 
                className="w-full min-h-[100px] rounded-xl border border-input bg-card p-4 text-sm outline-none"
                value={newClub.description}
                onChange={e => setNewClub({...newClub, description: e.target.value})}
                placeholder="Sobre o que é este clube?"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="eyebrow mb-2 block">Público</label>
                <div className="flex gap-2 p-1 bg-accent/20 rounded-xl">
                  <button 
                    type="button"
                    onClick={() => setNewClub({...newClub, isPublic: true})}
                    className={cn("flex-1 py-2 rounded-lg text-[0.6rem] font-bold uppercase tracking-wider transition-colors", newClub.isPublic ? "bg-primary text-primary-foreground shadow-sm" : "text-muted-foreground")}
                  >
                    Sim
                  </button>
                  <button 
                    type="button"
                    onClick={() => setNewClub({...newClub, isPublic: false})}
                    className={cn("flex-1 py-2 rounded-lg text-[0.6rem] font-bold uppercase tracking-wider transition-colors", !newClub.isPublic ? "bg-primary text-primary-foreground shadow-sm" : "text-muted-foreground")}
                  >
                    Não
                  </button>
                </div>
              </div>
              <div>
                <label className="eyebrow mb-2 block">Limite de Membros</label>
                <Input 
                  type="number"
                  value={newClub.memberLimit || ""}
                  onChange={e => setNewClub({...newClub, memberLimit: parseInt(e.target.value) || 0})}
                  placeholder="∞"
                  className="h-12 rounded-xl bg-paper border-border/50"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="eyebrow mb-2 block">Data de Início</label>
                <Input 
                  type="date"
                  value={newClub.startDate}
                  onChange={e => setNewClub({...newClub, startDate: e.target.value})}
                  className="h-12 rounded-xl bg-paper border-border/50"
                />
              </div>
              <div>
                <label className="eyebrow mb-2 block">Meta (Páginas)</label>
                <Input 
                  type="number"
                  value={newClub.goal}
                  onChange={e => setNewClub({...newClub, goal: parseInt(e.target.value) || 0})}
                  className="h-12 rounded-xl bg-paper border-border/50"
                />
              </div>
            </div>
          </section>

          <Button type="submit" className="w-full h-14 rounded-2xl bg-primary text-primary-foreground font-bold shadow-lg">
            Criar meu Clube
          </Button>
        </form>
      </div>
    );
  }

  return (
    <div className="pb-24">
      <ScreenHeader 
        title="Clubes" 
        subtitle="Leitura Coletiva" 
        right={
          <button 
            onClick={() => setShowCreate(true)}
            className="flex size-10 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg active:scale-95 transition-transform"
          >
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
          {joinedClubs.length > 0 ? (
            <div className="space-y-4">
              {joinedClubs.map(club => {
                const book = getBook(club.bookId);
                return (
                  <div key={club.id} className="rounded-3xl bg-paper p-0 border border-border/50 cover-shadow overflow-hidden group">
                    <div className="flex p-5 gap-4">
                      {book && (
                        <div className="w-20 shrink-0">
                          <img src={book.cover} alt={book.title} className="w-full aspect-[2/3] object-cover rounded-xl shadow-md" />
                        </div>
                      )}
                      <div className="flex-1 min-w-0 flex flex-col justify-center">
                        <Badge className="w-fit mb-2 text-[0.6rem] bg-primary/10 text-primary border-none">{club.theme}</Badge>
                        <h3 className="title-xl text-lg leading-tight truncate">{club.name}</h3>
                        <p className="text-[0.7rem] text-muted-foreground line-clamp-1 mt-1">{club.description}</p>
                      </div>
                    </div>

                    <div className="px-5 pb-5">
                      <div className="flex items-center justify-between mb-4 text-[0.65rem] uppercase tracking-widest font-bold text-muted-foreground">
                        <span>Progresso do grupo</span>
                        <span className="text-primary">53%</span>
                      </div>
                      <div className="h-1.5 w-full bg-accent/30 rounded-full overflow-hidden mb-6">
                        <div className="h-full bg-primary rounded-full transition-all duration-700" style={{ width: '53%' }} />
                      </div>

                      <div className="flex items-center justify-between gap-4">
                        <div className="flex -space-x-2">
                          {club.members.slice(0, 4).map((m, i) => (
                            <div key={i} className="size-8 rounded-full border-2 border-paper bg-accent flex items-center justify-center text-[0.6rem] font-bold shadow-sm overflow-hidden">
                              {m.avatar ? <img src={m.avatar} className="size-full object-cover" /> : m.name[0]}
                            </div>
                          ))}
                          {club.members.length > 4 && (
                            <div className="size-8 rounded-full border-2 border-paper bg-muted flex items-center justify-center text-[0.6rem] font-bold text-muted-foreground">
                              +{club.members.length - 4}
                            </div>
                          )}
                        </div>
                        <Button 
                          className="flex-1 bg-primary text-primary-foreground rounded-xl font-bold active:scale-95 transition-transform" 
                          onClick={() => navigate({ to: `/clube/${club.id}` })}
                        >
                          Entrar no Clube
                        </Button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="p-8 rounded-3xl border-2 border-dashed border-border/50 text-center">
              <Users className="size-8 text-muted-foreground mx-auto mb-2 opacity-40" />
              <p className="text-sm text-muted-foreground">Você ainda não entrou em nenhum clube.</p>
            </div>
          )}
        </section>

        {/* Descobrir Clubes */}
        <section>
          <h2 className="eyebrow mb-4">Descobrir novos mundos</h2>
          <div className="grid gap-3">
            {otherClubs.map(club => (
              <div 
                key={club.id} 
                onClick={() => navigate({ to: `/clube/${club.id}` })}
                className="flex items-center gap-4 p-4 rounded-2xl bg-paper border border-border/50 active:scale-[0.98] transition-transform cursor-pointer"
              >
                <div className="size-14 rounded-2xl bg-accent flex items-center justify-center text-primary font-bold text-xl shadow-sm">
                  {club.name[0]}
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="text-sm font-bold truncate">{club.name}</h3>
                  <p className="text-[0.65rem] text-muted-foreground line-clamp-1">{club.description}</p>
                  <div className="flex items-center gap-3 mt-1.5">
                    <div className="flex items-center gap-1">
                      <Users className="size-3 text-muted-foreground" />
                      <span className="text-[0.6rem] text-muted-foreground font-medium">{club.members.length}</span>
                    </div>
                    {!club.isPublic && (
                      <div className="flex items-center gap-1">
                        <Lock className="size-3 text-ember" />
                        <span className="text-[0.6rem] text-ember font-medium uppercase tracking-tighter">Privado</span>
                      </div>
                    )}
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

function cn(...classes: any[]) {
  return classes.filter(Boolean).join(" ");
}
