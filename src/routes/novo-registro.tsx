import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { ChevronLeft, Plus, X, NotebookPen, Quote, Sparkles, Camera, Star, Save } from "lucide-react";
import { useState } from "react";
import { useTg } from "@/lib/tg-store";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Stars } from "@/components/tg/BookBits";
import { type EntryKind } from "@/lib/tg-data";

export const Route = createFileRoute("/novo-registro")({
  component: NovoRegistro,
});

function NovoRegistro() {
  const navigate = useNavigate();
  const { books, addEntry } = useTg();
  const activeBook = books.find(b => b.status === "lendo") || books[0];
  
  const [formData, setFormData] = useState({
    bookId: activeBook?.id || "",
    kind: "nota" as EntryKind,
    text: "",
    page: activeBook?.currentPage || 0,
    rating: 0,
  });

  const handleSave = () => {
    if (!formData.text || !formData.bookId) return;
    addEntry(formData.bookId, formData.kind, formData.text, formData.page, formData.rating);
    navigate({ to: `/obra/${formData.bookId}` });
  };

  return (
    <div className="min-h-screen bg-background pb-20">
      <header className="sticky top-0 z-30 flex items-center justify-between bg-background/80 px-5 pt-8 pb-4 backdrop-blur-md">
        <button onClick={() => navigate({ to: "/" })} className="size-10 flex items-center justify-center rounded-full bg-accent/50">
          <X className="size-5" />
        </button>
        <h1 className="title-xl text-base">Novo Registro</h1>
        <button onClick={handleSave} className="text-primary font-bold text-sm uppercase tracking-widest">Salvar</button>
      </header>

      <div className="px-5 mt-6 space-y-8">
        {/* Seleção de Obra */}
        <section className="space-y-3">
          <Label className="eyebrow">Obra</Label>
          <div className="grid grid-cols-1 gap-2">
            <select 
              className="w-full p-4 rounded-2xl bg-paper border border-border/50 title-xl text-sm"
              value={formData.bookId}
              onChange={(e) => setFormData({...formData, bookId: e.target.value})}

            >
              {books.map(b => (
                <option key={b.id} value={b.id}>{b.title}</option>
              ))}
            </select>
          </div>
        </section>

        {/* Tipo de Registro */}
        <section className="space-y-3">
          <Label className="eyebrow">Tipo de Registro</Label>
          <RadioGroup 
            value={formData.kind} 
            onValueChange={(v) => setFormData({...formData, kind: v as EntryKind})}
            className="grid grid-cols-4 gap-2"
          >
            {[
              { id: "nota", icon: NotebookPen, label: "Nota" },
              { id: "citacao", icon: Quote, label: "Citação" },
              { id: "memoria", icon: Sparkles, label: "Memória" },
              { id: "resenha", icon: Star, label: "Resenha" },
            ].map((item) => (
              <Label key={item.id} htmlFor={item.id} className="cursor-pointer">
                <RadioGroupItem value={item.id} id={item.id} className="sr-only" />
                <div className={`flex flex-col items-center gap-2 p-3 rounded-2xl border transition-all ${formData.kind === item.id ? 'bg-primary border-primary text-primary-foreground' : 'bg-paper border-border/50 text-muted-foreground'}`}>
                  <item.icon className="size-5" />
                  <span className="text-[0.6rem] font-bold uppercase tracking-wider">{item.label}</span>
                </div>
              </Label>
            ))}
          </RadioGroup>
        </section>

        {/* Conteúdo */}
        <section className="space-y-3">
          <Label className="eyebrow">Pensamentos</Label>
          <Textarea 
            placeholder={formData.kind === 'citacao' ? "Escreva a citação aqui..." : "O que você está pensando?"}
            className={`min-h-[150px] p-4 rounded-2xl bg-paper border-border/50 text-base leading-relaxed ${formData.kind === 'citacao' ? 'hand italic' : ''}`}
            value={formData.text}
            onChange={(e) => setFormData({...formData, text: e.target.value})}
          />
        </section>

        {/* Detalhes Adicionais */}
        <section className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label className="eyebrow">Página</Label>
            <Input 
              type="number" 
              className="rounded-xl bg-paper border-border/50"
              value={formData.page.toString()}
              onChange={(e) => setFormData({...formData, page: parseInt(e.target.value) || 0})}
            />
          </div>
          {formData.kind === 'resenha' && (
            <div className="space-y-2">
              <Label className="eyebrow">Avaliação</Label>
              <div className="pt-2">
                <Stars value={formData.rating} onChange={(v) => setFormData({...formData, rating: v})} size={20} />
              </div>
            </div>
          )}
        </section>

        {/* Foto (Simulação) */}
        <section className="space-y-3">
          <Label className="eyebrow">Adicionar Foto</Label>
          <button className="w-full aspect-video rounded-3xl border-2 border-dashed border-border/50 flex flex-col items-center justify-center gap-2 text-muted-foreground hover:bg-accent/10 transition-colors">
            <Camera className="size-8 opacity-40" />
            <span className="text-xs">Toque para fazer upload</span>
          </button>
        </section>

        <Button onClick={handleSave} className="w-full bg-primary text-primary-foreground py-6 rounded-2xl text-base font-bold flex items-center gap-2">
          <Save className="size-5" />
          Salvar Registro no Caderno
        </Button>
      </div>
    </div>
  );
}
