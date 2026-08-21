import { createFileRoute, useNavigate, useSearch } from "@tanstack/react-router";
import { ChevronLeft, Plus, X, NotebookPen, Quote, Sparkles, Camera, Star, Save, Bold, Italic, List, BookOpen } from "lucide-react";
import { useState, useEffect } from "react";
import { useTg } from "@/lib/tg-store";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Stars } from "@/components/tg/BookBits";
import { type EntryKind, entryLabel } from "@/lib/tg-data";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/novo-registro")({
  validateSearch: (search: Record<string, unknown>) => {
    return {
      bookId: search['bookId'] as string | undefined,
    };
  },
  component: NovoRegistro,
});

function NovoRegistro() {
  const navigate = useNavigate();
  const search = useSearch({ from: '/novo-registro' });
  const bookId = search.bookId;
  const { books, userBooks, addEntry, isAuthenticated, reader } = useTg();

  useEffect(() => {
    if (!isAuthenticated) {
      navigate({ to: "/auth/login" });
    }
  }, [isAuthenticated, navigate]);

  if (!isAuthenticated) return null;

  
  const ubAtual = userBooks.find(ub => ub.bookId === bookId && ub.userId === reader.id) || userBooks.find(ub => ub.status === "lendo" && ub.userId === reader.id) || userBooks.find(ub => ub.userId === reader.id);
  const activeBook = ubAtual ? books.find(b => b.id === ubAtual.bookId) : books[0];
  
  const [formData, setFormData] = useState({
    bookId: activeBook?.id || "",
    kind: "nota" as EntryKind,
    text: "",
    page: ubAtual?.currentPage || 0,
    rating: 0,
    images: [] as string[],
    styles: { bold: false, italic: false, isQuote: false, isList: false, isHeading: false },
    stickers: [] as string[],
  });
  const [showTypeSelector, setShowTypeSelector] = useState(!search.bookId);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData(prev => ({ ...prev, images: [...prev.images, reader.result as string] }));
      };
      reader.readAsDataURL(file);
    }
  };

  const toggleStyle = (style: keyof typeof formData.styles) => {
    setFormData(prev => ({
      ...prev,
      styles: { ...prev.styles, [style]: !prev.styles[style] }
    }));
  };

  const addSticker = (sticker: string) => {
    setFormData(prev => ({ ...prev, stickers: [...prev.stickers, sticker] }));
  };

  const removeSticker = (index: number) => {
    setFormData(prev => ({ ...prev, stickers: prev.stickers.filter((_, i) => i !== index) }));
  };

  const handleSave = () => {
    if (!formData.text || !formData.bookId) return;
    addEntry(formData.bookId, formData.kind, formData.text, formData.page, formData.rating, formData.images, formData.styles, formData.stickers);
    navigate({ to: `/obra/${formData.bookId}` });
  };

  if (showTypeSelector) {
    return (
      <div className="min-h-screen bg-background p-6 flex flex-col justify-center animate-in fade-in duration-500">
        <header className="absolute top-0 left-0 right-0 p-8 flex justify-between items-center">
          <button onClick={() => navigate({ to: "/" })} className="size-10 flex items-center justify-center rounded-full bg-accent/50">
            <X className="size-5" />
          </button>
        </header>
        
        <div className="space-y-8 max-w-sm mx-auto w-full">
          <div className="text-center space-y-2">
            <h2 className="font-display text-2xl">O que você quer guardar desta leitura?</h2>
            <p className="text-muted-foreground text-sm">Escolha o tipo de página para o seu diário</p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {[
              { id: "nota", icon: NotebookPen, label: "Nota", desc: "Pensamentos livres" },
              { id: "citacao", icon: Quote, label: "Citação", desc: "Frases marcantes" },
              { id: "memoria", icon: Sparkles, label: "Memória", desc: "Momentos especiais" },
              { id: "resenha", icon: Star, label: "Resenha", desc: "Opinião editorial" },
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  setFormData(prev => ({ ...prev, kind: item.id as EntryKind }));
                  setShowTypeSelector(false);
                }}
                className="flex flex-col items-center gap-3 p-6 rounded-[2rem] bg-paper border border-border/40 soft-shadow active:scale-95 transition-all hover:bg-accent/10"
              >
                <div className="size-12 rounded-2xl bg-primary/10 flex items-center justify-center">
                  <item.icon className="size-6 text-primary" />
                </div>
                <div className="text-center">
                  <span className="block font-bold text-[0.6rem] uppercase tracking-wider">{item.label}</span>
                  <span className="text-[0.5rem] text-muted-foreground">{item.desc}</span>
                </div>
              </button>
            ))}
            <button
              onClick={() => {
                setFormData(prev => ({ ...prev, kind: "foto" as EntryKind }));
                setShowTypeSelector(false);
              }}
              className="col-span-2 flex items-center gap-4 p-5 rounded-[2rem] bg-paper border border-border/40 soft-shadow active:scale-95 transition-all hover:bg-accent/10"
            >
              <div className="size-12 rounded-2xl bg-primary/10 flex items-center justify-center">
                <Camera className="size-6 text-primary" />
              </div>
              <div className="text-left">
                <span className="block font-bold text-xs uppercase tracking-wider">Memória Visual</span>
                <span className="text-[0.6rem] text-muted-foreground">Adicione fotos e legendas</span>
              </div>
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background pb-20 animate-in slide-in-from-bottom-4 duration-500">
      <header className="sticky top-0 z-30 flex items-center justify-between bg-background/80 px-5 pt-8 pb-4 backdrop-blur-md">
        <button onClick={() => setShowTypeSelector(true)} className="size-10 flex items-center justify-center rounded-full bg-accent/50">
          <ChevronLeft className="size-5" />
        </button>
        <h1 className="title-xl text-base">{entryLabel[formData.kind]}</h1>
        <button onClick={handleSave} className="text-primary font-bold text-sm uppercase tracking-widest">Guardar</button>
      </header>

      <div className="px-5 mt-6 space-y-10">
        {/* Seleção de Obra (Discreta) */}
        <div className="flex items-center gap-3 px-2">
           <div className="size-8 rounded-lg bg-accent/30 flex items-center justify-center overflow-hidden">
             {activeBook?.cover ? <img src={activeBook.cover} className="size-full object-cover" /> : <BookOpen className="size-4 opacity-30" />}
           </div>
           <div>
             <p className="text-[0.6rem] eyebrow leading-none mb-1">Registrando em</p>
             <p className="text-xs font-display truncate max-w-[150px]">{activeBook?.title}</p>
           </div>
        </div>


        {/* Conteúdo */}
        <section className="space-y-3">
          <div className="flex items-center justify-between mb-2">
            <Label className="eyebrow">Pensamentos</Label>
            <div className="flex gap-2">
              <button 
                onClick={() => toggleStyle('isHeading')}
                className={`p-2 rounded-lg border ${formData.styles.isHeading ? 'bg-primary text-primary-foreground border-primary' : 'bg-paper border-border/50'}`}
              >
                <span className="font-bold text-[0.6rem]">H</span>
              </button>
              <button 
                onClick={() => toggleStyle('bold')}
                className={`p-2 rounded-lg border ${formData.styles.bold ? 'bg-primary text-primary-foreground border-primary' : 'bg-paper border-border/50'}`}
              >
                <Bold className="size-3" />
              </button>
              <button 
                onClick={() => toggleStyle('italic')}
                className={`p-2 rounded-lg border ${formData.styles.italic ? 'bg-primary text-primary-foreground border-primary' : 'bg-paper border-border/50'}`}
              >
                <Italic className="size-3" />
              </button>
              <button 
                onClick={() => toggleStyle('isList')}
                className={`p-2 rounded-lg border ${formData.styles.isList ? 'bg-primary text-primary-foreground border-primary' : 'bg-paper border-border/50'}`}
              >
                <List className="size-3" />
              </button>
              <button 
                onClick={() => toggleStyle('isQuote')}
                className={`p-2 rounded-lg border ${formData.styles.isQuote ? 'bg-primary text-primary-foreground border-primary' : 'bg-paper border-border/50'}`}
              >
                <Quote className="size-3" />
              </button>
            </div>
          </div>
          <Textarea 
            placeholder={
              formData.kind === 'citacao' ? "“Escreva a frase marcante aqui...”" : 
              formData.kind === 'memoria' ? "O que aconteceu nesta leitura?" :
              formData.kind === 'resenha' ? "Minhas impressões finais sobre a obra..." :
              "Escreva livremente..."
            }
            className={cn(
              "min-h-[250px] p-8 rounded-[2.5rem] bg-paper border-border/30 text-base leading-relaxed sketchbook-paper shadow-inner transition-all",
              (formData.kind === 'citacao' || formData.styles.isQuote) && "hand italic text-xl",
              formData.styles.bold && "font-bold",
              formData.styles.italic && "italic",
              formData.styles.isHeading && "text-2xl font-display",
              formData.styles.isList && "list-disc pl-10"
            )}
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

        {/* Foto (Real) */}
        <section className="space-y-3">
          <Label className="eyebrow">Adicionar Memória Visual</Label>
          <div className="grid grid-cols-2 gap-3">
            {formData.images.map((img, i) => (
              <div key={i} className="relative aspect-video rounded-3xl overflow-hidden border border-border/20 shadow-md sketchbook-paper p-1">
                <div className="size-full rounded-2xl overflow-hidden">
                  <img src={img} className="size-full object-cover" alt={`Upload ${i}`} />
                </div>
                <button 
                  onClick={() => setFormData(prev => ({ ...prev, images: prev.images.filter((_, idx) => idx !== i) }))}
                  className="absolute top-2 right-2 size-6 rounded-full bg-black/50 text-white flex items-center justify-center backdrop-blur-sm"
                >
                  <X className="size-3" />
                </button>
              </div>
            ))}
            <label className="aspect-video rounded-[2rem] border-2 border-dashed border-border/30 flex flex-col items-center justify-center gap-2 text-muted-foreground hover:bg-accent/10 transition-all cursor-pointer group">
              <div className="size-10 rounded-2xl bg-primary/5 flex items-center justify-center group-hover:scale-110 transition-transform">
                <Camera className="size-5 text-primary/40" />
              </div>
              <span className="text-[0.6rem] font-bold uppercase tracking-wider opacity-60">Upload</span>
              <input type="file" accept="image/*" className="sr-only" onChange={handleFileUpload} />
            </label>
          </div>
        </section>

        {/* Stickers (Sketchbook Experience) */}
        <section className="space-y-3 pb-4">
          <Label className="eyebrow">Stickers Decorativos</Label>
          <div className="flex flex-wrap gap-3 p-4 rounded-3xl bg-paper/50 border border-border/30">
            {['✨', '❤️', '🌸', '📚', '📎', '📌', '⭐', '🍀', '🖋️', '🌈'].map((s) => (
              <button 
                key={s} 
                onClick={() => addSticker(s)}
                className="size-10 flex items-center justify-center text-xl rounded-xl bg-paper border border-border/50 active:scale-90 transition-transform shadow-sm hover:shadow-md"
              >
                {s}
              </button>
            ))}
          </div>
          {formData.stickers.length > 0 && (
            <div className="flex flex-wrap gap-3 mt-4 p-5 rounded-[2rem] bg-accent/10 border border-primary/10 relative overflow-hidden sketchbook-paper">
               {formData.stickers.map((s, i) => (
                 <div key={i} className="relative group animate-in zoom-in-50 duration-300">
                   <span className="text-3xl drop-shadow-md select-none">{s}</span>
                   <button 
                     onClick={() => removeSticker(i)}
                     className="absolute -top-2 -right-2 size-5 rounded-full bg-destructive text-destructive-foreground flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow-sm"
                   >
                     <X className="size-3" />
                   </button>
                 </div>
               ))}
            </div>
          )}
        </section>

        <div className="flex gap-4 pt-6 border-t border-border/10">
          <Button onClick={() => setShowTypeSelector(true)} variant="outline" className="flex-1 py-7 rounded-[2rem] border-border/30 text-muted-foreground hover:bg-accent/10">Trocar Tipo</Button>
          <Button onClick={handleSave} className="flex-1 bg-primary text-primary-foreground py-7 rounded-[2.5rem] text-base font-bold flex items-center justify-center gap-2 shadow-lg shadow-primary/20 active:scale-95 transition-all">
            <Save className="size-5" />
            Guardar Página
          </Button>
        </div>
      </div>
    </div>
  );
}
