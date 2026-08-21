import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Flame, NotebookPen, Sparkles } from "lucide-react";
import { Cover, ProgressBar } from "@/components/tg/BookBits";
import { communityFeed, formatDate, percent } from "@/lib/tg-data";
import { useTg } from "@/lib/tg-store";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Início · TG" },
      { name: "description", content: "Continue sua leitura atual, sua ofensiva e seu caderno." },
      { property: "og:title", content: "Início · TG" },
      { property: "og:description", content: "Continue de onde você parou." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Inicio,
});

function saudacao() {
  const h = new Date().getHours();
  if (h < 6) return "Boa madrugada";
  if (h < 12) return "Bom dia";
  if (h < 19) return "Boa tarde";
  return "Boa noite";
}

function Inicio() {
  const { reader, books, entries } = useTg();
  const atual = books.find((b) => b.status === "lendo");
  const outros = books.filter((b) => b.status === "lendo" && b.id !== atual?.id);
  const ultimoRegistro = entries[0];

  return (
      <div className="px-5 py-8 prose prose-slate">
        <p>Você está frustrado com um resultado de IA que claramente não atendeu à necessidade. Vou reescrever sua solicitação para que seja um prompt claro, técnico e eficaz para uma IA de programação.</p>
        <p><strong>Prompt Melhorado:</strong></p>
        <blockquote>
          "Eu recebi um resultado de código que está claramente errado ou inútil. Preciso de ajuda para corrigir e entender o problema.
          <br /><br />
          <strong>Contexto:</strong> O código abaixo foi gerado por uma IA, mas apresenta um erro lógico/sintático que impede sua execução ou não realiza a tarefa desejada. Forneça o código problemático:
          <pre><code>insira aqui o código que não funcionou</code></pre>
          <strong>Sua Tarefa:</strong>
          <ol>
            <li><strong>Analise o código:</strong> Identifique e explique de forma técnica o(s) erro(s) específico(s). Mencione a linha exata, o conceito violado (ex: escopo de variável, lógica de loop, tratamento de exceção) e o resultado esperado versus o obtido.</li>
            <li><strong>Forneça a Correção:</strong> Escreva uma versão corrigida e otimizada do código. Comente cada alteração significativa para destacar o que foi mudado e por quê.</li>
            <li><strong>Explicação Pedagólica:</strong> Forneça uma explicação clara sobre o erro comum cometido e as boas práticas que devem ser seguidas para evitá-lo no futuro.</li>
          </ol>
          O objetivo é que eu aprenda com o erro e tenha um exemplo funcional e bem explicado."
        </blockquote>
      </div>
  );
}
