# Plano de Implementação: Caderno de Leitura (Sketchbook Literário)

Este plano foca na transformação do "Caderno de Leitura" em uma experiência de sketchbook funcional e visualmente rica, mantendo a identidade visual atual (Creme & Verde Pastel).

## 1. Ajustes no Data Schema e Store (`src/lib/tg-store.tsx` e `src/lib/tg-data.ts`)
- Expandir o tipo `Entry` para incluir:
  - `rating`: número (1-5) para resenhas.
  - `stickers`: array de strings (IDs de stickers).
  - `styles`: objeto para formatação de texto (negrito, itálico, etc. - já iniciado).
- Adicionar métodos no Store:
  - `updateEntry(entryId: string, updates: Partial<Entry>)` para edição.
  - `deleteEntry(entryId: string)` com persistência.

## 2. Refatoração do Fluxo de "Novo Registro" (`src/routes/novo-registro.tsx`)
- **Correção de Fluxo**:
  - Implementar navegação de volta correta (`navigate(-1)`) ao cancelar ou fechar (botão X).
  - Garantir que o estado local seja limpo e que o registro só seja criado no Store ao clicar em "Salvar".
- **Seleção de Tipo**:
  - Interface clara para escolher entre Nota, Resenha, Citação, Memória, Foto.
- **Editor de Sketchbook**:
  - Área de edição com fundo de textura de papel.
  - Toolbar para formatação (Negrito, Itálico, Citação, Lista).
  - Sistema de upload de múltiplas imagens com preview.
  - Biblioteca de stickers selecionáveis (estrelas, corações, flores, fitas).

## 3. Implementação da Página de Resenha
- Layout específico para resenhas dentro do editor.
- Seletor de 5 estrelas.
- Composição visual que mistura texto, imagens e stickers.

## 4. Timeline do Caderno e Detalhes da Obra (`src/routes/obra.$bookId.tsx`)
- **Timeline Vertical**:
  - Renderização diferenciada por tipo de registro (ex: Citações com fonte manuscrita, Resenhas como cards completos).
  - Exibição de stickers e múltiplas imagens.
- **Interatividade**:
  - Clicar em um registro abre a visualização/edição.
  - Botão de exclusão com diálogo de confirmação.
- **Integração no Livro**:
  - Garantir que o botão "+" na página da obra passe o `bookId` automaticamente para o novo registro.

## 5. Detalhes Técnicos
- **Persistência**: Continuar usando `localStorage` através do `TgProvider`.
- **Mobile First**: Design otimizado para ~390px, garantindo que o teclado não cubra os campos principais e que modais sejam fáceis de fechar.
- **Estética**: Uso de fontes serifadas e manuscritas, bordas arredondadas orgânicas e sombras suaves para o efeito "scrapbook".

## Verificação
- Testar fluxo completo: Abrir livro -> Criar memória -> Adicionar foto/sticker -> Salvar -> Verificar na timeline do livro.
- Testar edição e exclusão.
- Garantir que registros de livros diferentes não se misturem.
