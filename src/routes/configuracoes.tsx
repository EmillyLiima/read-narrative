import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { toast } from "sonner";
import { ScreenHeader } from "@/components/tg/AppShell";
import { ChevronLeft, LogOut, User, Lock, Bell, Eye, BookMarked, Camera } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useTg } from "@/lib/tg-store";
import { useState } from "react";

export const Route = createFileRoute("/configuracoes")({
  component: Configuracoes,
});

function Configuracoes() {
  const navigate = useNavigate();
  const { reader, updateReader } = useTg();
  const [formData, setFormData] = useState({
    name: reader.name,
    username: reader.username,
    bio: reader.bio,
    email: reader.email || "",
  });

  const handleSave = () => {
    updateReader(formData);
    toast.success("Perfil atualizado com sucesso!");
  };

  return (
    <div className="pb-24">
      <header className="sticky top-0 z-30 flex items-center gap-3 bg-background/80 px-5 pt-8 pb-4 backdrop-blur-md">
        <button 
          onClick={() => navigate({ to: "/perfil" })}
          className="flex size-10 items-center justify-center rounded-full bg-accent/50"
        >
          <ChevronLeft className="size-5" />
        </button>
        <h1 className="title-xl text-base">Configurações</h1>
      </header>

      <div className="px-5 mt-6">
        <Tabs defaultValue="perfil" className="w-full">
          <TabsList className="grid w-full grid-cols-3 bg-accent/20 rounded-xl p-1">
            <TabsTrigger value="perfil" className="rounded-lg data-[state=active]:bg-paper data-[state=active]:shadow-sm">Perfil</TabsTrigger>
            <TabsTrigger value="conta" className="rounded-lg data-[state=active]:bg-paper data-[state=active]:shadow-sm">Conta</TabsTrigger>
            <TabsTrigger value="prefs" className="rounded-lg data-[state=active]:bg-paper data-[state=active]:shadow-sm">Preferências</TabsTrigger>
          </TabsList>

          <TabsContent value="perfil" className="mt-8 space-y-6">
            <div className="flex flex-col items-center gap-4 py-4">
              <div className="relative size-24">
                <div className="size-full rounded-full border-4 border-paper bg-primary/10 flex items-center justify-center text-3xl font-bold text-primary">
                  {reader.name[0]}
                </div>
                <button className="absolute bottom-0 right-0 size-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center shadow-lg">
                  <Camera className="size-4" />
                </button>
              </div>
              <p className="text-xs text-muted-foreground uppercase tracking-widest font-bold">Alterar foto</p>
            </div>

            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="edit-name">Nome</Label>
                <Input id="edit-name" value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="edit-username">@usuário</Label>
                <Input id="edit-username" value={formData.username} onChange={(e) => setFormData({...formData, username: e.target.value})} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="edit-bio">Biografia</Label>
                <Input id="edit-bio" value={formData.bio} onChange={(e) => setFormData({...formData, bio: e.target.value})} />
              </div>
              <Button onClick={handleSave} className="w-full bg-primary text-primary-foreground mt-4">Salvar Alterações</Button>
            </div>
          </TabsContent>

          <TabsContent value="conta" className="mt-8 space-y-6">
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="edit-email">E-mail</Label>
                <Input id="edit-email" type="email" value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})} />
              </div>
              <div className="pt-4 space-y-3">
                <h3 className="eyebrow">Segurança</h3>
                <button className="flex w-full items-center justify-between p-4 rounded-xl bg-accent/10">
                  <div className="flex items-center gap-3">
                    <Lock className="size-4 text-muted-foreground" />
                    <span className="text-sm font-medium">Alterar Senha</span>
                  </div>
                  <ChevronLeft className="size-4 text-muted-foreground" />
                </button>
                <button className="flex w-full items-center justify-between p-4 rounded-xl bg-accent/10">
                  <div className="flex items-center gap-3">
                    <Eye className="size-4 text-muted-foreground" />
                    <span className="text-sm font-medium">Privacidade</span>
                  </div>
                  <ChevronLeft className="size-4 text-muted-foreground" />
                </button>
              </div>

              <div className="pt-8">
                <Button variant="destructive" className="w-full flex items-center gap-2" onClick={() => navigate({ to: "/auth/login" })}>
                  <LogOut className="size-4" />
                  Sair da Conta
                </Button>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="prefs" className="mt-8 space-y-4">
            <button className="flex w-full items-center justify-between p-4 rounded-xl bg-accent/10">
              <div className="flex items-center gap-3">
                <Bell className="size-4 text-muted-foreground" />
                <span className="text-sm font-medium">Notificações</span>
              </div>
              <div className="size-5 rounded-full bg-primary" />
            </button>
            <button className="flex w-full items-center justify-between p-4 rounded-xl bg-accent/10">
              <div className="flex items-center gap-3">
                <BookMarked className="size-4 text-muted-foreground" />
                <span className="text-sm font-medium">Preferências de Leitura</span>
              </div>
              <ChevronLeft className="size-4 text-muted-foreground" />
            </button>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
