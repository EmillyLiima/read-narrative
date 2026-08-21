import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { ScreenHeader } from "@/components/tg/AppShell";
import { useTg } from "@/lib/tg-store";
import { ArrowLeft, Save, Trash2, UserMinus, Book, Info } from "lucide-react";
import { useState, useMemo, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export const Route = createFileRoute("/clube/$clubId/admin" as any)({
  component: ClubeAdminView,
});

function ClubeAdminView() {
  const { clubId } = (Route as any).useParams();
  const navigate = useNavigate();
  const { 
    clubs, 
    reader, 
    books, 
    updateClub, 
    removeMember, 
    deleteClub, 
    isAuthenticated 
  } = useTg();
  
  const club = clubs.find(c => c.id === clubId);
  
  const [formData, setFormData] = useState({
    name: club?.name || "",
    description: club?.description || "",
    theme: club?.theme || "",
    bookId: club?.bookId || "",
    frequency: club?.frequency || "",
  });

  useEffect(() => {
    if (!isAuthenticated) {
      navigate({ to: "/auth/login" });
      return;
    }
    if (club && club.adminId !== reader.id) {
      toast.error("Acesso negado: você não é o administrador deste clube.");
      navigate({ to: "/clube/$clubId", params: { clubId } });
    }
  }, [isAuthenticated, club, reader.id, navigate, clubId]);

  if (!isAuthenticated || !club || club.adminId !== reader.id) return null;

  const handleSave = () => {
    if (!formData.name.trim()) {
      toast.error("O nome do clube é obrigatório.");
      return;
    }
    updateClub(club.id, formData);
    toast.success("Configurações atualizadas com sucesso!");
    navigate({ to: "/clube/$clubId", params: { clubId } });
  };

  const handleDelete = () => {
    deleteClub(club.id);
    toast.success("Clube excluído com sucesso.");
    navigate({ to: "/clubes" });
  };

  const handleRemoveMember = (userId: string, name: string) => {
    if (userId === club.adminId) {
      toast.error("O administrador não pode ser removido.");
      return;
    }
    removeMember(club.id, userId);
    toast.success(`${name} foi removido do clube.`);
  };

  return (
    <div className="pb-32 bg-background min-h-screen">
      <header className="px-5 pt-8 pb-4 flex items-center justify-between border-b border-border/10 bg-paper/50 backdrop-blur-sm sticky top-0 z-50">
        <button 
          onClick={() => navigate({ to: "/clube/$clubId", params: { clubId } })} 
          className="size-10 flex items-center justify-center rounded-full bg-accent/50 active:scale-90 transition-transform"
        >
          <ArrowLeft className="size-5" />
        </button>
        <h1 className="text-xs font-bold uppercase tracking-[0.2em]">Administrar Clube</h1>
        <button 
          onClick={handleSave}
          className="size-10 flex items-center justify-center rounded-full bg-primary text-primary-foreground active:scale-90 transition-transform"
        >
          <Save className="size-5" />
        </button>
      </header>

      <div className="px-5 mt-8 space-y-8">
        {/* Informações Básicas */}
        <section className="space-y-4">
          <h2 className="eyebrow">Informações Gerais</h2>
          <div className="space-y-4 rounded-3xl bg-paper p-6 cover-shadow">
            <div className="space-y-1.5">
              <label className="text-[0.65rem] font-bold uppercase tracking-widest text-muted-foreground ml-1">Nome do Clube</label>
              <Input 
                value={formData.name} 
                onChange={e => setFormData(f => ({ ...f, name: e.target.value }))}
                className="rounded-xl border-border/40 focus:border-primary/50"
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-[0.65rem] font-bold uppercase tracking-widest text-muted-foreground ml-1">Descrição</label>
              <Textarea 
                value={formData.description} 
                onChange={e => setFormData(f => ({ ...f, description: e.target.value }))}
                className="rounded-xl border-border/40 focus:border-primary/50 min-h-[100px]"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-[0.65rem] font-bold uppercase tracking-widest text-muted-foreground ml-1">Tema</label>
                <Input 
                  value={formData.theme} 
                  onChange={e => setFormData(f => ({ ...f, theme: e.target.value }))}
                  className="rounded-xl border-border/40 focus:border-primary/50"
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-[0.65rem] font-bold uppercase tracking-widest text-muted-foreground ml-1">Frequência</label>
                <Input 
                  value={formData.frequency} 
                  onChange={e => setFormData(f => ({ ...f, frequency: e.target.value }))}
                  className="rounded-xl border-border/40 focus:border-primary/50"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Leitura Atual */}
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="eyebrow">Leitura Atual</h2>
            <Badge variant="outline" className="text-[0.6rem] border-primary/20 text-primary">Trocar Livro</Badge>
          </div>
          <div className="rounded-3xl bg-paper p-6 border border-primary/10">
            <Select 
              value={formData.bookId} 
              onValueChange={val => setFormData(f => ({ ...f, bookId: val }))}
            >
              <SelectTrigger className="w-full h-14 rounded-xl border-border/40">
                <SelectValue placeholder="Selecione um livro" />
              </SelectTrigger>
              <SelectContent>
                {books.map(b => (
                  <SelectItem key={b.id} value={b.id}>
                    {b.title} — {b.author}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <p className="mt-3 text-[0.6rem] text-muted-foreground text-center italic">
              A alteração do livro atual atualizará a jornada coletiva de todos os membros.
            </p>
          </div>
        </section>

        {/* Membros */}
        <section className="space-y-4">
          <h2 className="eyebrow">Membros ({club.members.length})</h2>
          <div className="space-y-3">
            {club.members.map(member => (
              <div key={member.userId} className="flex items-center justify-between p-4 rounded-2xl bg-paper border border-border/30">
                <div className="flex items-center gap-3">
                  <div className="size-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold">
                    {member.avatar ? <img src={member.avatar} className="size-full rounded-full object-cover" /> : member.name[0]}
                  </div>
                  <div>
                    <p className="text-sm font-bold">{member.name} {member.userId === club.adminId && <span className="text-[0.6rem] text-primary bg-primary/10 px-1.5 py-0.5 rounded-md ml-1 uppercase">Admin</span>}</p>
                    <p className="text-[0.6rem] text-muted-foreground uppercase tracking-widest">{member.percent}% concluído</p>
                  </div>
                </div>
                {member.userId !== club.adminId && (
                  <button 
                    onClick={() => handleRemoveMember(member.userId, member.name)}
                    className="size-8 flex items-center justify-center rounded-lg bg-ember/10 text-ember active:scale-90 transition-transform"
                  >
                    <UserMinus className="size-4" />
                  </button>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* Zona de Perigo */}
        <section className="pt-4">
          <Dialog>
            <DialogTrigger asChild>
              <Button variant="ghost" className="w-full text-ember bg-ember/5 hover:bg-ember/10 rounded-2xl py-6 font-bold border border-ember/10">
                <Trash2 className="size-4 mr-2" />
                Excluir Clube Permanentemente
              </Button>
            </DialogTrigger>
            <DialogContent className="rounded-3xl w-[90%] max-w-[400px]">
              <DialogHeader>
                <DialogTitle className="text-center font-display text-xl text-ember">Excluir Clube?</DialogTitle>
              </DialogHeader>
              <div className="py-4 text-center">
                <div className="size-16 rounded-full bg-ember/10 flex items-center justify-center mx-auto mb-4 text-ember">
                  <Trash2 className="size-8" />
                </div>
                <p className="text-sm text-muted-foreground">
                  Esta ação é irreversível. Todas as discussões e histórico de leitura deste clube serão removidos para todos os membros.
                </p>
              </div>
              <DialogFooter className="flex-row gap-3">
                <Button variant="ghost" className="flex-1 rounded-xl py-6 font-bold border border-border/40">Cancelar</Button>
                <Button onClick={handleDelete} className="flex-1 rounded-xl py-6 font-bold bg-ember text-white">Excluir</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </section>
      </div>
    </div>
  );
}
