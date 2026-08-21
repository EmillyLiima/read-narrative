# Plano de Sincronização de Progresso e Dados

Integrar o progresso de leitura entre todas as funcionalidades (Biblioteca, Perfil, Estatísticas, Clubes, Caderno e Atividades) utilizando o `UserBook` como fonte única de verdade.

## 1. Fonte Única no Store (`src/lib/tg-store.tsx`)
- **Derived Stats**: Remover `booksRead` e `pagesRead` estáticos de `reader` e calculá-los dinamicamente a partir de `userBooks` no `useMemo` do context provider.
- **Refatorar `updateProgress`**:
  - Atualizar `currentPage` no `UserBook`.
  - Se `currentPage >= book.pages`, marcar `status = "lido"` e registrar `finishedAt`.
  - Sincronizar automaticamente a porcentagem dos membros nos `clubs` se o usuário atual for um membro.
  - Consolidar a lógica de `streak` para evitar duplicidade de dias (já parcialmente implementado, mas farei uma revisão).
- **Refatorar `setStatus`**: Garantir que ao marcar como "lido" manualmente, o `currentPage` vá para o total de páginas e vice-versa.
- **Auditoria de `addActivity`**: Garantir que apenas mudanças significativas gerem atividades no feed.

## 2. Ajustes na UI para Consistência
- **Obra (`src/routes/obra.$bookId.tsx`)**:
  - Garantir que a barra de progresso interativa e os botões de +/- usem a mesma função do store.
  - Sincronizar o status visual imediatamente.
- **Biblioteca (`src/routes/biblioteca.tsx`)**:
  - Garantir que a lista reflita o progresso real sem necessidade de reload.
- **Perfil e Estatísticas**:
  - As rotas `src/routes/perfil.tsx` e `src/routes/estatisticas.tsx` já calculam dados de `userBooks`, mas revisarei para garantir que usam as mesmas funções utilitárias.

## 3. Clubes e Spoilers (`src/routes/clube.$clubId.tsx`)
- Garantir que a trava de spoiler (`unlockAtPercent`) compare com o progresso real do `UserBook` do usuário.
- Sincronizar a exibição da "Jornada Coletiva" com os dados do store.

## Detalhes Técnicos
- Utilizar `useMemo` dentro do `TgProvider` para expor estatísticas globais (`totalLidos`, `totalPaginas`) sem redundância no estado.
- Manter a persistência via `localStorage` na mesma chave.
- Preservar o isolamento por `userId` implementado no Prompt 9A.

## Arquivos afetados
- `src/lib/tg-store.tsx` (Lógica central)
- `src/routes/obra.$bookId.tsx` (Interação de progresso)
- `src/routes/perfil.tsx` (Exibição de stats)
- `src/routes/estatisticas.tsx` (Cálculos de histórico)
- `src/components/tg/BookBits.tsx` (Componente de progresso)
