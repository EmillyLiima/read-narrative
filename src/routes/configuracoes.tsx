import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { toast } from "sonner";
import { ChevronLeft, LogOut, Lock, Bell, Eye, BookMarked, Camera, User, Palette } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useTg } from "@/lib/tg-store";
import { useState, useEffect } from "react";


export const Route = createFileRoute("/configuracoes")({
  component: Configuracoes,
});

function Configuracoes() {
  const navigate = useNavigate();
  const { reader, updateReader, isAuthenticated } = useTg();

  useEffect(() => {
    if (!isAuthenticated) {
      navigate({ to: "/auth/login" });
    }
  }, [isAuthenticated, navigate]);

  if (!isAuthenticated) return null;

  const [formData, setFormData] = useState(() => ({
    name: reader.name || "",
    username: reader.username || "",
    bio: reader.bio || "",
    email: reader.email || "",
  }));

  const handleSave = () => {
    updateReader(formData);
    toast.success("Perfil atualizado com sucesso!");
    navigate({ to: "/perfil" });
  };

  return (
    <div className="pb-24 min-h-screen bg-background">
      <header className="sticky top-0 z-30 flex items-center gap-3 bg-background/80 px-5 pt-8 pb-4 backdrop-blur-md border-b border-border/50">
        <button 
          onClick={() => navigate({ to: "/perfil" })}
          className="flex size-10 items-center justify-center rounded-full bg-accent/50 active:scale-95 transition-transform"
        >
          <ChevronLeft className="size-5" />
        </button>
        <h1 className="title-xl text-lg">Configurações</h1>
      </header>

      <div className="px-5 mt-6">
        <Tabs defaultValue="perfil" className="w-full">
          <TabsList className="grid w-full grid-cols-3 bg-accent/20 rounded-xl p-1 mb-8">
            <TabsTrigger value="perfil" className="rounded-lg data-[state=active]:bg-paper data-[state=active]:shadow-sm text-sm">Perfil</TabsTrigger>
            <TabsTrigger value="conta" className="rounded-lg data-[state=active]:bg-paper data-[state=active]:shadow-sm text-sm">Conta</TabsTrigger>
            <TabsTrigger value="prefs" className="rounded-lg data-[state=active]:bg-paper data-[state=active]:shadow-sm text-sm">Prefs</TabsTrigger>
          </TabsList>

          <TabsContent value="perfil" className="space-y-6 animate-in fade-in duration-500">
            <div className="flex flex-col items-center gap-4 py-4">
              <div className="relative size-24">
                <div className="size-full rounded-full border-4 border-paper bg-primary/10 flex items-center justify-center text-3xl font-bold text-primary">
                  {reader.name[0]}
                </div>
                <button className="absolute bottom-0 right-0 size-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center shadow-lg border-2 border-background">
                  <Camera className="size-4" />
                </button>
              </div>
            </div>

            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="edit-name" className="text-xs uppercase font-bold tracking-widest text-muted-foreground">Nome</Label>
                <Input id="edit-name" value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} className="h-12 rounded-2xl" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="edit-username" className="text-xs uppercase font-bold tracking-widest text-muted-foreground">@usuário</Label>
                <Input id="edit-username" value={formData.username} onChange={(e) => setFormData({...formData, username: e.target.value})} className="h-12 rounded-2xl" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="edit-bio" className="text-xs uppercase font-bold tracking-widest text-muted-foreground">Biografia</Label>
                <Input id="edit-bio" value={formData.bio} onChange={(e) => setFormData({...formData, bio: e.target.value})} className="h-12 rounded-2xl" />
              </div>
              <Button onClick={handleSave} className="w-full h-12 rounded-2xl bg-primary text-primary-foreground font-bold mt-4 shadow-lg shadow-primary/20 active:scale-[0.98] transition-transform">
                Salvar Alterações
              </Button>
            </div>
          </TabsContent>

          <TabsContent value="conta" className="space-y-8 animate-in fade-in duration-500">
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="edit-email" className="text-xs uppercase font-bold tracking-widest text-muted-foreground">E-mail</Label>
                <Input id="edit-email" type="email" value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})} className="h-12 rounded-2xl" />
              </div>
              <p className="text-[0.7rem] text-muted-foreground italic px-2">Seu e-mail é privado e não aparece no perfil público.</p>
            </div>

            <div className="space-y-3">
              <h3 className="eyebrow uppercase tracking-widest">Segurança</h3>
              <button className="flex w-full items-center justify-between p-4 rounded-2xl bg-accent/10 hover:bg-accent/20 transition-colors">
                <div className="flex items-center gap-3">
                  <Lock className="size-4 text-muted-foreground" />
                  <span className="text-sm font-medium">Alterar Senha</span>
                </div>
                <ChevronLeft className="size-4 text-muted-foreground rotate-180" />
              </button>
              <button className="flex w-full items-center justify-between p-4 rounded-2xl bg-accent/10 hover:bg-accent/20 transition-colors">
                <div className="flex items-center gap-3">
                  <Eye className="size-4 text-muted-foreground" />
                  <span className="text-sm font-medium">Privacidade e Visibilidade</span>
                </div>
                <ChevronLeft className="size-4 text-muted-foreground rotate-180" />
              </button>
            </div>
          </TabsContent>

          <TabsContent value="prefs" className="space-y-3 animate-in fade-in duration-500">
            <button className="flex w-full items-center justify-between p-4 rounded-2xl bg-accent/10 hover:bg-accent/20 transition-colors">
              <div className="flex items-center gap-3">
                <Bell className="size-4 text-muted-foreground" />
                <span className="text-sm font-medium">Notificações</span>
              </div>
              <div className="size-5 rounded-full bg-primary" />
            </button>
            <button className="flex w-full items-center justify-between p-4 rounded-2xl bg-accent/10 hover:bg-accent/20 transition-colors">
              <div className="flex items-center gap-3">
                <BookMarked className="size-4 text-muted-foreground" />
                <span className="text-sm font-medium">Preferências de Leitura</span>
              </div>
              <ChevronLeft className="size-4 text-muted-foreground rotate-180" />
            </button>
            <button className="flex w-full items-center justify-between p-4 rounded-2xl bg-accent/10 hover:bg-accent/20 transition-colors">
              <div className="flex items-center gap-3">
                <Palette className="size-4 text-muted-foreground" />
                <span className="text-sm font-medium">Aparência</span>
              </div>
              <ChevronLeft className="size-4 text-muted-foreground rotate-180" />
            </button>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}