# Plano de Implementação: Clubes Completos + Leitura Coletiva + Discussões

O objetivo é transformar a funcionalidade de Clubes em uma experiência central e funcional de leitura coletiva, permitindo que os usuários leiam juntos, acompanhem progressos individuais em uma jornada coletiva e discutam obras com proteção contra spoilers.

## 1. Evolução do Modelo de Dados (`src/lib/tg-data.ts` e `src/lib/tg-store.tsx`)

- **Tipos e Interfaces**:
    - Expandir `Club`: adicionar `members` (lista de `userId` e progresso), `nextBookId`, `adminId`, `isPublic`, `rules`, `memberLimit`, `frequency`.
    - Expandir `Discussion`: adicionar `description`, `commentsCount`, `isLocked` (calculado), `createdAt`.
    - Criar `Comment`: `id`, `discussionId`, `userId`, `text`, `date`.
- **Store**:
    - Adicionar `addDiscussion(clubId, data)` e `addComment(discussionId, data)`.
    - Adicionar `joinClub(clubId)` e `leaveClub(clubId)`.
    - Implementar lógica de cálculo de "Média de Progresso do Clube" e "Posição na Jornada".

## 2. Área de Clubes (`src/routes/clubes.tsx`)

- **Refatoração da Lista**:
    - Divisão clara: "Meus Clubes", "Descobrir Clubes" e botão de destaque "Criar Clube".
    - Cards visuais ricos: Capa da obra atual, tema em destaque, contador de membros e meta de leitura.
- **Fluxo de Criação**:
    - Modal ou página dedicada para preencher: Nome, Capa (Upload), Tema (Select + Custom), Livro Atual (Busca no Banco Global), Meta, Frequência e Visibilidade.

## 3. Página Individual do Clube (`src/routes/clube.$clubId.tsx`)

- **Cabeçalho e Info**: Design mobile-first com imagem de capa do clube, botão de ação (Participar/Sair/Editar).
- **Jornada Coletiva**: Implementar componente visual de trilha (horizontal) mostrando o progresso dos membros (avatares) ao longo da obra.
- **Livro Atual**: Seção com detalhes da obra e atalho para o banco global.
- **Membros**: Lista detalhada com progresso individual em percentual.
- **Próxima Leitura**: Espaço para obra planejada.

## 4. Sistema de Discussões e Spoilers

- **Área de Discussões**:
    - Listagem de tópicos vinculados a pontos de leitura (% ou capítulo).
    - **Proteção de Spoiler**: O conteúdo da discussão e comentários só é renderizado se `userBook.currentPage / book.pages * 100 >= discussion.unlockAtPercent`.
    - Feedback visual para discussões bloqueadas: "Continue lendo para desbloquear...".
- **Criação de Discussão**:
    - Interface para o membro escolher o ponto de desbloqueio (com sugestão inteligente baseada no progresso atual).

## 5. Visual e Mobile-First

- Manter a paleta Creme & Sage Green.
- Foco em cards verticais, avatares circulares e tipografia elegante.
- Garantir que a trilha de progresso funcione perfeitamente em telas de ~390px.

## Detalhes Técnicos

- **Persistência**: Continuar usando `localStorage` com `TgProvider`.
- **Componentes**: Utilizar `shadcn/ui` para formulários e modais de criação.
- **Navegação**: TanStack Router para transições suaves entre lista, clube e discussões.
