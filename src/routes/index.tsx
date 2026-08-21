import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";

/**
 * For the code present, I get the error below.
 * 
 * Please think step-by-step in order to resolve it.
 * ```
 * Rendered more hooks than during the previous render.
 * 
 * {
 *   "timestamp": 1787355680673,
 *   "error_type": "RUNTIME_ERROR",
 *   "filename": "/clube/club-1787355658866-784",
 *   "lineno": 0,
 *   "colno": 0,
 *   "stack": "Error: Rendered more hooks than during the previous render.\n    at updateWorkInProgressHook (https://b53f9e5f-b066-4255-b77e-6bc844f79259.lovableproject.com/node_modules/.vite/deps/react-dom_client.js?v=78954c4d:4325:12)\n    at updateReducer (https://b53f9e5f-b066-4255-b77e-6bc844f79259.lovableproject.com/node_modules/.vite/deps/react-dom_client.js?v=78954c4d:4416:29)\n    at Object.useState (https://b53f9e5f-b066-4255-b77e-6bc844f79259.lovableproject.com/node_modules/.vite/deps/react-dom_client.js?v=78954c4d:13299:13)\n    at exports.useState (https://b53f9e5f-b066-4255-b77e-6bc844f79259.lovableproject.com/node_modules/.vite/deps/react.js?v=78954c4d:748:31)\n    at ClubeView (https://b53f9e5f-b066-4255-b77e-6bc844f79259.lovableproject.com/src/routes/clube.$clubId.tsx?t=1787355400143&tsr-split=component:314:40)\n    at Object.react_stack_bottom_frame (https://b53f9e5f-b066-4255-b77e-6bc844f79259.lovableproject.com/node_modules/.vite/deps/react-dom_client.js?v=78954c4d:12864:12)\n    at renderWithHooks (https://b53f9e5f-b066-4255-b77e-6bc844f79259.lovableproject.com/node_modules/.vite/deps/react-dom_client.js?v=78954c4d:4211:19)\n    at updateFunctionComponent (https://b53f9e5f-b066-4255-b77e-6bc844f79259.lovableproject.com/node_modules/.vite/deps/react-dom_client.js?v=78954c4d:5567:16)\n    at beginWork (https://b53f9e5f-b066-4255-b77e-6bc844f79259.lovableproject.com/node_modules/.vite/deps/react-dom_client.js?v=78954c4d:6138:20)\n    at runWithFiberInDEV (https://b53f9e5f-b066-4255-b77e-6bc844f79259.lovableproject.com/node_modules/.vite/deps/react-dom_client.js?v=78954c4d:850:66)",
 *   "has_blank_screen": true
 * }
 * ```
 */

import { useState, useEffect, useMemo } from "react";

/*
# TRILHA DE LEITURA — PROMPT 9B

## SINCRONIZAÇÃO REAL DO PROGRESSO

Esta etapa deve integrar o progresso de leitura entre as funcionalidades existentes.

IMPORTANTE:

O Prompt 9A foi concluído com sucesso e não quebrou o aplicativo. PRESERVE esse estado.

NÃO recrie o Store.

NÃO altere a identidade visual.

NÃO redesenhe telas.

NÃO remova funcionalidades.

NÃO altere o funcionamento do Caderno, Clubes, Comunidade ou Perfil além do necessário para sincronizar os dados.

Antes de editar, leia as implementações atuais e reutilize as funções existentes.

## 1. FONTE ÚNICA DO PROGRESSO

O progresso pessoal de cada livro deve ser armazenado no UserBook do usuário atual.

Utilize os dados já existentes para:

- página atual;

- total de páginas;

- porcentagem;

- status: Quero ler, Lendo ou Lido;

- data de início;

- data de conclusão, quando aplicável.

Evite manter diferentes valores de progresso para a mesma relação usuário/obra.

## 2. ATUALIZAÇÃO DO PROGRESSO

Quando o usuário alterar a página atual ou porcentagem:

- atualizar o UserBook;

- recalcular a porcentagem quando necessário;

- atualizar imediatamente a interface;

- persistir no localStorage;

- manter o valor após recarregar o aplicativo.

Se o usuário atingir 100% ou marcar "Terminei o livro":

- mudar o status para Lido;

- registrar a conclusão;

- preservar todo o histórico existente.

Não alterar automaticamente livros que não pertencem ao usuário atual.

## 3. BIBLIOTECA

A Biblioteca deve utilizar o mesmo UserBook.

Quando o progresso for alterado em:

- página da obra;

- Caderno;

- qualquer outro local que já permita atualização;

a Biblioteca deve refletir imediatamente:

- progresso;

- página;

- status.

Não criar uma segunda fonte de progresso.

## 4. PERFIL E ESTATÍSTICAS

Os números existentes do Perfil e da área de Estatísticas devem utilizar os dados reais do usuário atual.

Atualizar automaticamente quando houver mudanças em:

- livros lidos;

- páginas lidas;

- livros em andamento;

- gêneros;

- datas de leitura.

Preserve os gráficos e o layout atuais.

Não criar novos gráficos nesta etapa.

## 5. OFENSIVA

A Ofensiva deve considerar registros reais de leitura.

Quando o usuário registrar atividade de leitura em um dia, esse dia poderá contribuir para a ofensiva.

Não conte simplesmente a atualização do progresso como vários dias diferentes.

Evite duplicar o mesmo dia.

Se já existir uma estrutura de histórico de leitura, utilize-a.

Preserve a interface atual da Ofensiva.

## 6. CLUBES

Quando o usuário estiver participando de um clube que possui o mesmo livro:

- o progresso individual deve ser obtido do UserBook;

- a posição do usuário na leitura coletiva deve ser atualizada;

- as discussões devem continuar respeitando o progresso individual e a proteção contra spoilers.

Não revelar automaticamente discussões de capítulos ainda não alcançados.

Não alterar o design dos clubes.

## 7. CADERNO

Os registros do Caderno continuam vinculados ao usuário e ao livro.

Não transformar cada registro em uma alteração obrigatória de progresso.

O usuário pode escrever uma memória, resenha, citação ou outro registro sem necessariamente avançar a leitura.

Caso já exista uma ação específica de atualizar progresso no Caderno, ela deve utilizar o mesmo UserBook.

## 8. ATIVIDADES

Quando já existir uma estrutura de atividades, utilize-a para registrar ações relevantes, como:

- começou a ler um livro;

- atualizou significativamente o progresso;

- terminou um livro.

Evite criar uma atividade a cada pequena alteração de página.

Preserve atividades e seeds existentes.

## 9. TESTES

Depois da implementação, teste:

1. Abrir um livro.

2. Alterar a página.

3. Verificar a porcentagem.

4. Ir para Biblioteca.

5. Confirmar o mesmo progresso.

6. Abrir Perfil/Estatísticas.

7. Confirmar que os números foram atualizados.

8. Verificar Ofensiva.

9. Se o livro estiver em um clube, verificar o progresso coletivo.

10. Recarregar a página e confirmar que o progresso permanece.

11. Marcar um livro como concluído e confirmar o status Lido.

## REGRA FINAL

Faça alterações pequenas e compatíveis com o código atual.

Se uma funcionalidade já estiver funcionando corretamente, NÃO a reescreva.

Se encontrar uma estrutura duplicada de progresso, prefira adaptar a estrutura existente em vez de criar outra.

Se houver risco de quebrar uma funcionalidade existente, pare e informe o problema em vez de fazer uma grande refatoração.

Ao terminar, informe exatamente quais arquivos foram alterados e quais fluxos foram testados.
*/

import { ArrowRight, Flame, NotebookPen, Sparkles, Quote, Star } from "lucide-react";
import { Cover, ProgressBar } from "@/components/tg/BookBits";
import { formatDate, percent } from "@/lib/tg-data";
import { useTg } from "@/lib/tg-store";
import { ScreenHeader } from "@/components/tg/AppShell";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Início · Trilha de Leitura" },
      { name: "description", content: "Continue sua jornada literária." },
      { property: "og:title", content: "Início · Trilha de Leitura" },
      { property: "og:description", content: "Seu diário literário moderno." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  beforeLoad: ({ context, location }) => {
    // Note: In TanStack Router, we check auth state here or in the component.
    // Since we're using a simulated provider, we'll stick to the component useEffect 
    // to avoid context issues during the build/prerender phase.
  },
  component: Inicio,
});


function useSaudacao() {
  const [saudacao, setSaudacao] = useState("");
  useEffect(() => {
    const h = new Date().getHours();
    if (h < 6) setSaudacao("Boa madrugada");
    else if (h < 12) setSaudacao("Bom dia");
    else if (h < 19) setSaudacao("Boa tarde");
    else setSaudacao("Boa noite");
  }, []);
  return saudacao;
}

function Inicio() {
  const { isAuthenticated, reader, books, userBooks, entries, updateProgress } = useTg();
  const navigate = useNavigate();
  const saudacao = useSaudacao();

  useEffect(() => {
    if (!isAuthenticated) {
      navigate({ to: "/auth/login" });
    }
  }, [isAuthenticated, navigate]);

  const ubAtual = useMemo(() => {
    if (!isAuthenticated) return null;
    return userBooks.find((ub) => ub.status === "lendo" && ub.userId === reader.id);
  }, [userBooks, reader.id, isAuthenticated]);

  if (!isAuthenticated) return null;

  const atual = ubAtual ? books.find(b => b.id === ubAtual.bookId) : null;
  const p = (atual && ubAtual) ? percent(atual.pages, ubAtual.currentPage) : 0;


  return (
    <div className="flex flex-col gap-8">
      <ScreenHeader 
        title={`${saudacao}, ${reader.name}`} 
        subtitle="Sua Jornada"
        right={
          <Link to="/ofensiva" className="flex items-center gap-1.5 rounded-full bg-primary/10 px-3 py-1.5 text-ember active:scale-95 transition-transform">
            <Flame className="size-4 fill-ember" />
            <span className="text-sm font-bold">{reader.streak}</span>
          </Link>
        }
      />

      {/* Meta Diária e Ofensiva */}
      <section className="px-5">
        <Link 
          to="/ofensiva" 
          className="block rounded-3xl bg-primary text-primary-foreground p-6 shadow-md relative overflow-hidden active:scale-[0.98] transition-all"
        >
          <div className="relative z-10">
            <div className="flex items-center justify-between mb-4">
              <span className="text-[0.65rem] font-bold uppercase tracking-[0.2em] opacity-80">Meta de Leitura</span>
              <div className="flex items-center gap-1.5">
                <Flame className="size-4 fill-ember text-ember" />
                <span className="text-sm font-bold">{reader.streak} dias</span>
              </div>
            </div>
            
            <div className="flex items-end justify-between mb-3">
              <div className="text-3xl font-display">
                {reader.dailyGoalProgress} <span className="text-sm font-medium opacity-60">/ {reader.dailyGoal} págs</span>
              </div>
              {reader.dailyGoalProgress >= reader.dailyGoal && (
                <span className="text-[0.6rem] bg-paper/20 px-2 py-1 rounded-full font-bold uppercase tracking-wider">Meta concluída!</span>
              )}
            </div>

            <div className="h-2 w-full bg-paper/20 rounded-full overflow-hidden">
              <div 
                className="h-full bg-paper rounded-full transition-all duration-700"
                style={{ width: `${Math.min(100, (reader.dailyGoalProgress / reader.dailyGoal) * 100)}%` }}
              />
            </div>
          </div>
          <Sparkles className="absolute -right-6 -bottom-6 size-24 opacity-10 rotate-12" />
        </Link>
      </section>

      {/* Leitura Atual */}
      <section className="px-5">
        <h2 className="eyebrow mb-4">Lendo agora</h2>
        {(atual && ubAtual) ? (
          <div className="relative overflow-hidden rounded-3xl bg-paper p-5 cover-shadow">
            <div className="flex gap-5">
              <Cover book={atual} className="w-24 shrink-0" eager />
              <div className="flex flex-1 flex-col justify-center min-w-0">
                <h3 className="title-xl text-foreground truncate">{atual.title}</h3>
                <p className="text-muted-foreground">{atual.author}</p>
                
                <div className="mt-4">
                  <div className="flex justify-between text-[0.65rem] text-muted-foreground uppercase tracking-widest mb-1.5">
                    <span>Progresso</span>
                    <span>{p}%</span>
                  </div>
                  <ProgressBar 
                    value={p} 
                    onChange={(newPercent) => {
                      const newPage = Math.round((newPercent / 100) * atual.pages);
                      updateProgress(atual.id, newPage);
                    }}
                  />
                  <p className="mt-2 text-[0.6rem] text-muted-foreground italic text-center opacity-60">
                    Toque ou arraste para atualizar
                  </p>
                </div>
              </div>
            </div>
            <Link 
              to="/obra/$bookId" 
              params={{ bookId: atual.id }}
              search={{ status: 'reading' }}
              className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-primary py-3.5 text-sm font-bold text-primary-foreground transition-transform active:scale-[0.98]"
            >
              Continuar lendo
              <ArrowRight className="size-4" />
            </Link>
          </div>
        ) : (
          <div className="rounded-3xl border-2 border-dashed border-muted p-10 text-center">
            <p className="text-muted-foreground">Nenhuma leitura em andamento.</p>
            <Link to="/biblioteca" className="mt-4 inline-block text-sm font-medium text-primary underline">Ir para biblioteca</Link>
          </div>
        )}
      </section>

      {/* Acesso Rápido ao Caderno */}
      <section className="px-5">
        <div className="flex items-center justify-between mb-4">
          <h2 className="eyebrow">Caderno</h2>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <Link to="/novo-registro" search={{ bookId: undefined }} className="flex flex-col gap-3 rounded-2xl bg-accent/30 p-4 active:scale-95 transition-transform">
            <NotebookPen className="size-5 text-primary" />
            <div>
              <p className="text-sm font-medium">Novo registro</p>
              <p className="text-[0.65rem] text-muted-foreground">Pensamentos e notas</p>
            </div>
          </Link>
          <Link to="/clubes" className="flex flex-col gap-3 rounded-2xl bg-primary/5 p-4 border border-primary/10 active:scale-95 transition-transform">
            <Sparkles className="size-5 text-ember" />
            <div>
              <p className="text-sm font-medium">Memórias</p>
              <p className="text-[0.65rem] text-muted-foreground">Recordações de leitura</p>
            </div>
          </Link>
        </div>
      </section>

      {/* Atividade Recente */}
      <section className="px-5">
        <h2 className="eyebrow mb-4">Atividade recente</h2>
        <div className="space-y-4">
          {entries.filter(e => e.userId === reader.id).slice(0, 3).map((entry) => {
            const entryBook = books.find(b => b.id === entry.bookId);
            return (
              <div key={entry.id} className="flex items-start gap-4 p-4 rounded-2xl bg-paper border border-border/40 cover-shadow">
                <div className="size-10 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                  {entry.kind === "nota" && <NotebookPen className="size-5 text-primary" />}
                  {entry.kind === "citacao" && <Quote className="size-5 text-primary" />}
                  {entry.kind === "memoria" && <Sparkles className="size-5 text-ember" />}
                  {entry.kind === "resenha" && <Star className="size-5 text-ember" />}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-1">
                    <p className="text-[0.65rem] text-muted-foreground font-bold uppercase tracking-widest">{formatDate(entry.date)}</p>
                    {entry.page && <p className="text-[0.6rem] text-muted-foreground italic">p. {entry.page}</p>}
                  </div>
                  <p className="text-xs font-bold truncate mb-1">{entryBook?.title || "Obra desconhecida"}</p>
                  <p className="text-[0.7rem] text-muted-foreground line-clamp-2 italic">
                    {entry.text}
                  </p>
                </div>
              </div>
            );
          })}
          {entries.length === 0 && (
            <div className="p-8 rounded-3xl border-2 border-dashed border-border/50 text-center">
              <p className="text-sm text-muted-foreground">Sua timeline está vazia. Comece a registrar sua jornada!</p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
