# Plano de Correção: Clubes, Discussões e Persistência

Corrigir problemas funcionais nos fluxos de clubes e discussões, garantindo persistência e isolamento de dados.

## 1. Correções no Store (`src/lib/tg-store.tsx`)
- Remover a sobrescrita de `discussions` no `useMemo` do Provider que estava forçando o uso dos seeds.
- Garantir que `addComment` e `addDiscussion` atualizem o estado corretamente.
- Implementar suporte para "Chat Geral" do clube utilizando o modelo de `Comment` com um ID de discussão especial (`club-ID-general`).

## 2. Correções na Tela de Clube (`src/routes/clube.$clubId.tsx`)
- **Chat Geral**:
    - Substituir o mock estático por mensagens reais do Store filtradas pelo ID especial do chat geral do clube.
    - Implementar o envio de mensagens chamando `addComment`.
- **Discussões e Spoilers**:
    - Implementar a visualização da conversa de uma discussão específica ao clicar nela (usando um estado local `selectedDiscussionId`).
    - Garantir que a lógica de bloqueio por progresso (UserBook) funcione corretamente e mostre o feedback visual de spoiler.
    - Permitir voltar da visualização de discussão para a lista de discussões.

## 3. Correções na Criação de Clubes (`src/routes/clubes.tsx`)
- Garantir que novos clubes tenham IDs únicos e não compartilhem referências com o clube seed.
- Validar se a seleção de livro padrão faz sentido.

## 4. Atualização de Dashboard (`src/routes/index.tsx`)
- Atualizar o texto visual conforme solicitado pelo usuário.

## 5. Verificação e Testes
- Testar envio de mensagens no chat geral e em discussões.
- Verificar se as mensagens persistem após navegação e recarregamento.
- Testar criação de múltiplos clubes e garantir que são independentes.
- Validar bloqueio de spoilers com diferentes progressos de leitura.
