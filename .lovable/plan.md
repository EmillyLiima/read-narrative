# Plano de Integração e Auditoria de Dados (Prompt 9)

Este plano foca em consolidar as funcionalidades existentes em um sistema único e coerente, garantindo a integridade dos dados, isolamento entre usuários e persistência robusta, conforme solicitado no Prompt 9.

## User Review Required

> [!IMPORTANT]
> Esta etapa não altera o visual, mas consolida toda a lógica interna. Algumas sementes (seed data) serão ajustadas para refletir o novo modelo de "Fonte Única de Dados".

- [ ] Confirmar se a separação entre `Book` (global) e `UserBook` (pessoal) atende a todas as necessidades de privacidade.
- [ ] Validar a regra de desbloqueio de discussões por progresso de leitura.

## Proposed Changes

### 1. Núcleo de Dados e Persistência (`src/lib/tg-store.tsx`)
- **Fonte Única de Dados**: Refinar a estrutura para garantir que `Book` seja o metadado global e `UserBook` o estado pessoal.
- **Isolamento**: Adicionar `userId` a todas as entidades (`UserBook`, `Entry`, `ClubMember`, `Follow`, `Activity`).
- **Cálculos Reais**: Substituir quaisquer valores fixos (hardcoded) no Perfil e Estatísticas por funções que filtram e agregam dados do estado real.
- **Persistência**: Revisar a lógica de sincronização com o `localStorage` para evitar perda de dados durante a navegação.

### 2. Caderno e Entradas (`src/routes/novo-registro.tsx`, `src/routes/obra.$bookId.tsx`)
- Vincular cada `Entry` obrigatoriamente a um `userId`.
- Garantir que a criação de registros a partir de uma obra passe o `bookId` automaticamente.
- Implementar as ações de edição e exclusão de registros com persistência.

### 3. Progresso e Sincronização
- Centralizar a atualização de progresso no `UserBook`.
- Disparar automaticamente atualizações em cascata: quando um livro é terminado, atualizar status na Biblioteca, incrementar contadores no Perfil/Estatísticas e gerar atividade na Comunidade.

### 4. Clubes e Spoilers (`src/routes/clubes.tsx`, `src/routes/obra.$bookId.tsx`)
- Fazer com que os clubes consumam o progresso individual do `UserBook` de cada membro.
- Implementar a lógica de `unlockAtPercent` nas discussões, bloqueando o conteúdo para usuários que ainda não atingiram o progresso necessário.

### 5. Social e Comunidade (`src/routes/comunidade.tsx`, `src/routes/perfil.$userId.tsx`)
- Validar as ações de seguir/deixar de seguir com IDs únicos.
- Filtrar o feed da comunidade para priorizar usuários seguidos e mostrar apenas atividades reais.

### 6. Auditoria de Navegação e Estados Vazios
- Revisar todos os botões e links para garantir que possuem ações conectadas.
- Adicionar estados vazios amigáveis para todas as telas (Biblioteca, Atividades, Clubes) quando não houver dados.

## Technical Details

- **ID Generation**: Utilizar `crypto.randomUUID()` ou similar para garantir IDs únicos para todos os novos objetos.
- **Memoization**: Utilizar `useMemo` extensivamente no Store para os cálculos estatísticos, garantindo performance e reatividade sem recarregamentos.
- **Route Protection**: Refinar o `beforeLoad` e os guards de componente para garantir que usuários não acessem dados privados de terceiros.

## Context

Este trabalho resolve as inconsistências apontadas no Prompt 9, preparando o aplicativo para uma futura migração para um backend real com Lovable Cloud.
