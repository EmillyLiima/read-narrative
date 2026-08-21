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
        <h1 className="text-3xl font-bold">TG — Aplicativo de Leitura</h1>
        <h2>Conceito</h2>
        <p>Aplicativo mobile de leitura que acompanha o usuário durante toda a experiência de uma história.</p>
        <p>O livro é o centro do aplicativo, conectando:</p>
        <ul>
          <li>descoberta;</li>
          <li>biblioteca;</li>
          <li>progresso de leitura;</li>
          <li>caderno pessoal;</li>
          <li>memórias;</li>
          <li>hábito/ofensiva;</li>
          <li>comunidade;</li>
          <li>clubes.</li>
        </ul>
        <p>A experiência segue o ciclo:</p>
        <p><strong>Descobrir → Escolher → Ler → Registrar → Compartilhar → Descobrir novamente</strong></p>
        <hr />
        <h2>Diferencial</h2>
        <p>O aplicativo não deve ser apenas uma biblioteca, diário, rede social ou clube de leitura.</p>
        <p>O diferencial é <strong>unir essas experiências através da própria leitura</strong>.</p>
        <p>Ao acessar uma obra, o usuário encontra tudo relacionado a ela:</p>
        <ul>
          <li>capa, título e autor;</li>
          <li>progresso;</li>
          <li>página atual;</li>
          <li>continuar leitura;</li>
          <li>anotações;</li>
          <li>citações;</li>
          <li>fotos;</li>
          <li>memórias;</li>
          <li>avaliação e resenha;</li>
          <li>ofensiva;</li>
          <li>clube e leitores que também estão lendo;</li>
          <li>discussões relacionadas ao progresso.</li>
        </ul>
        <hr />
        <h1>Estrutura do aplicativo</h1>
        <h2>1. Início</h2>
        <p>Tela principal focada na leitura atual.</p>
        <p>Deve mostrar:</p>
        <ul>
          <li>saudação;</li>
          <li>livro atual;</li>
          <li>capa;</li>
          <li>progresso;</li>
          <li>botão "Continuar lendo";</li>
          <li>ofensiva;</li>
          <li>atividade recente;</li>
          <li>acesso ao caderno;</li>
          <li>recomendações/atividades da comunidade.</li>
        </ul>
        <p>Deve ser vertical, simples e confortável para uso com uma mão.</p>
        <hr />
        <h2>2. Biblioteca</h2>
        <p>Organização pessoal das obras.</p>
        <p>Categorias:</p>
        <ul>
          <li><strong>Lendo agora</strong></li>
          <li><strong>Quero ler</strong></li>
          <li><strong>Lidos</strong></li>
        </ul>
        <p>Cada obra pode mostrar:</p>
        <ul>
          <li>capa;</li>
          <li>título;</li>
          <li>autor;</li>
          <li>progresso;</li>
          <li>status;</li>
          <li>avaliação.</li>
        </ul>
        <p>O usuário pode pesquisar ou cadastrar manualmente uma obra, incluindo:</p>
        <ul>
          <li>título;</li>
          <li>autor;</li>
          <li>capa;</li>
          <li>páginas;</li>
          <li>gênero;</li>
          <li>tipo de obra.</li>
        </ul>
        <p>Deve aceitar livros, mangás, HQs, fanfics, webnovels e outros formatos.</p>
        <hr />
        <h2>3. Página da obra</h2>
        <p>É o centro da experiência.</p>
        <p>Deve reunir:</p>
        <h3>Informações</h3>
        <ul>
          <li>capa;</li>
          <li>título;</li>
          <li>autor;</li>
          <li>tipo;</li>
          <li>status.</li>
        </ul>
        <h3>Progresso</h3>
        <ul>
          <li>porcentagem;</li>
          <li>página atual;</li>
          <li>total de páginas;</li>
          <li>atualização de progresso;</li>
          <li>continuar leitura.</li>
        </ul>
        <h3>Minha experiência</h3>
        <ul>
          <li>anotações;</li>
          <li>pensamentos;</li>
          <li>citações;</li>
          <li>fotos;</li>
          <li>memórias;</li>
          <li>avaliação;</li>
          <li>resenha.</li>
        </ul>
        <h3>Comunidade</h3>
        <ul>
          <li>pessoas lendo a mesma obra;</li>
          <li>clube relacionado;</li>
          <li>discussões.</li>
        </ul>
        <hr />
        <h2>4. Caderno de leitura</h2>
        <p>Espaço pessoal para registrar a experiência da leitura.</p>
        <p>Pode conter:</p>
        <ul>
          <li>textos;</li>
          <li>pensamentos;</li>
          <li>citações;</li>
          <li>fotos;</li>
          <li>memórias;</li>
          <li>avaliações;</li>
          <li>pequenas ilustrações.</li>
        </ul>
        <p>Os registros formam uma memória cronológica daquela leitura.</p>
        <p>A experiência deve lembrar um diário literário, mas continuar integrada ao aplicativo.</p>
        <hr />
        <h2>5. Ofensiva</h2>
        <p>Sistema para incentivar a constância da leitura.</p>
        <p>Exemplo:</p>
        <p><strong>🔥 8 dias de leitura</strong></p>
        <p>Pode incluir metas como:</p>
        <ul>
          <li>páginas por dia;</li>
          <li>minutos por dia;</li>
          <li>outro objetivo configurável.</li>
        </ul>
        <p>A gamificação deve ser discreta e não transformar a leitura em competição.</p>
        <hr />
        <h2>6. Comunidade</h2>
        <p>A comunidade deve ser focada exclusivamente em leitura.</p>
        <p>Possibilidades:</p>
        <ul>
          <li>adicionar amigos;</li>
          <li>acompanhar leituras;</li>
          <li>comentar;</li>
          <li>compartilhar avaliações;</li>
          <li>compartilhar experiências;</li>
          <li>participar de clubes.</li>
        </ul>
        <p>Não deve parecer uma rede social genérica.</p>
        <hr />
        <h2>7. Clubes</h2>
        <p>Usuários podem criar e participar de clubes.</p>
        <p>Cada clube pode possuir:</p>
        <ul>
          <li>nome;</li>
          <li>imagem;</li>
          <li>descrição;</li>
          <li>tema;</li>
          <li>número de participantes;</li>
          <li>frequência de leitura;</li>
          <li>livro atual;</li>
          <li>progresso coletivo;</li>
          <li>membros;</li>
          <li>discussões.</li>
        </ul>
        <p>O progresso dos participantes pode ser visualizado.</p>
        <h3>Spoilers</h3>
        <p>As discussões devem respeitar o progresso individual.</p>
        <p>Conteúdos de capítulos ainda não alcançados ficam bloqueados.</p>
        <p>Exemplo:</p>
        <p><strong>🔒 Discussão do capítulo 15</strong></p>
        <p>"Avance sua leitura para desbloquear esta discussão."</p>
        <hr />
        <h2>8. Descobrir</h2>
        <p>Área para encontrar novas histórias.</p>
        <p>Pode apresentar:</p>
        <ul>
          <li>recomendações;</li>
          <li>listas temáticas;</li>
          <li>obras populares;</li>
          <li>recomendações de amigos;</li>
          <li>conteúdos da comunidade;</li>
          <li>gêneros;</li>
          <li>autores.</li>
        </ul>
        <p>Futuramente, as recomendações podem considerar histórico, avaliações e preferências.</p>
        <hr />
        <h2>9. Perfil</h2>
        <p>Representa o usuário como leitor.</p>
        <p>Informações:</p>
        <ul>
          <li>foto;</li>
          <li>nome;</li>
          <li>usuário;</li>
          <li>bio;</li>
          <li>livros lidos;</li>
          <li>páginas lidas;</li>
          <li>ofensiva;</li>
          <li>clubes;</li>
          <li>gêneros favoritos.</li>
        </ul>
        <p>Também deve apresentar uma visão da jornada de leitura do usuário.</p>
        <hr />
        <h1>Identidade visual</h1>
        <p>Misturar duas referências:</p>
        <h3>Biblioteca antiga renovada</h3>
        <ul>
          <li>literatura;</li>
          <li>livros;</li>
          <li>papel;</li>
          <li>elegância;</li>
          <li>aconchego;</li>
          <li>sensação de biblioteca.</li>
        </ul>
        <h3>Diário artístico</h3>
        <ul>
          <li>registros pessoais;</li>
          <li>aquarela;</li>
          <li>fotografias;</li>
          <li>pequenas ilustrações;</li>
          <li>escrita manual;</li>
          <li>memórias.</li>
        </ul>
        <p>Resultado:</p>
        <p><strong>literário + aconchegante + sofisticado + artístico + moderno</strong></p>
        <p>Não deve parecer uma biblioteca antiga literal nem um scrapbook infantil.</p>
        <hr />
        <h1>Cores</h1>
        <p>Paleta limitada e limpa.</p>
        <h3>Azul-marinho</h3>
        <p>Cor principal da identidade.</p>
        <p>Usar em:</p>
        <ul>
          <li>navegação;</li>
          <li>títulos;</li>
          <li>botões;</li>
          <li>destaques;</li>
          <li>identidade visual.</li>
        </ul>
        <h3>Creme</h3>
        <p>Cor base da interface.</p>
        <p>Usar em:</p>
        <ul>
          <li>fundos;</li>
          <li>áreas de leitura;</li>
          <li>espaços de respiro.</li>
        </ul>
        <p>Outras cores devem aparecer apenas de forma discreta, principalmente através de aquarelas, ilustrações e pequenos detalhes.</p>
        <p>Evitar poluição visual e excesso de cores.</p>
        <hr />
        <h1>Tipografia</h1>
        <h3>Títulos</h3>
        <p>Serifada elegante, com personalidade literária.</p>
        <h3>Interface</h3>
        <p>Sans-serif limpa e legível.</p>
        <h3>Elementos pessoais</h3>
        <p>Fonte manuscrita apenas em pequenos detalhes, como anotações e frases decorativas.</p>
        <hr />
        <h1>Layout</h1>
        <p>O projeto deve ser <strong>mobile-first</strong>, pensado inicialmente para smartphones de aproximadamente 390px.</p>
        <p>Não deve parecer um site responsivo.</p>
        <p>Deve parecer um aplicativo.</p>
        <p>Princípios:</p>
        <ul>
          <li>navegação inferior fixa;</li>
          <li>conteúdo vertical;</li>
          <li>botões fáceis de tocar;</li>
          <li>hierarquia clara;</li>
          <li>poucos elementos por bloco;</li>
          <li>rolagem natural;</li>
          <li>uso confortável com uma mão.</li>
        </ul>
        <hr />
        <h1>O aplicativo NÃO deve parecer</h1>
        <ul>
          <li>site responsivo;</li>
          <li>dashboard;</li>
          <li>loja de livros;</li>
          <li>cópia do Goodreads;</li>
          <li>cópia do Skoob;</li>
          <li>cópia do TikTok;</li>
          <li>rede social genérica;</li>
          <li>infantil;</li>
          <li>excessivamente gamificado;</li>
          <li>excessivamente colorido;</li>
          <li>poluído;</li>
          <li>corporativo.</li>
        </ul>
        <hr />
        <h1>MVP — TG</h1>
        <p>Como o projeto será desenvolvido por duas pessoas em aproximadamente dois meses:</p>
        <h3>Prioridade máxima</h3>
        <ul>
          <li>cadastro/login;</li>
          <li>perfil;</li>
          <li>biblioteca;</li>
          <li>cadastro de obras;</li>
          <li>progresso;</li>
          <li>caderno;</li>
          <li>avaliação;</li>
          <li>ofensiva;</li>
          <li>criação de clubes;</li>
          <li>participação em clubes;</li>
          <li>acompanhamento de progresso;</li>
          <li>discussões básicas.</li>
        </ul>
        <h3>Prioridade secundária</h3>
        <ul>
          <li>amigos;</li>
          <li>recomendações;</li>
          <li>feed;</li>
          <li>estatísticas avançadas;</li>
          <li>compartilhamento.</li>
        </ul>
        <h3>Futuro</h3>
        <ul>
          <li>vídeos;</li>
          <li>recomendação avançada;</li>
          <li>compatibilidade entre leitores;</li>
          <li>recursos sociais mais complexos.</li>
        </ul>
        <hr />
        <h1>Princípio do projeto</h1>
        <p>Antes de adicionar uma funcionalidade:</p>
        <blockquote><strong>Isso melhora a experiência de leitura?</strong></blockquote>
        <p>O objetivo não é ter o maior número de funcionalidades, mas criar uma experiência de leitura coerente.</p>
        <h2>Frase provisória</h2>
        <p><strong>"Um espaço para viver, registrar e compartilhar histórias."</strong></p>
      </div>
  );
}
