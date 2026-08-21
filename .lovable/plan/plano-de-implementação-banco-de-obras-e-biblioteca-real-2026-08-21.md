# Plano de Implementação — Banco de Obras e Biblioteca Real

Implementação do fluxo real de cadastro e gerenciamento de obras, separando a entidade "Obra" (banco geral) do estado do "Usuário x Obra" (biblioteca pessoal), garantindo persistência e experiência mobile-first.

## 1. Evolução do Modelo de Dados
- **src/lib/tg-data.ts**:
    - Expandir `Book` para incluir metadados globais (synopsis, readers, ratings).
    - Criar `UserBook` (ou atualizar a relação na Store) para armazenar dados específicos do usuário: progresso, status pessoal, categorias, favorita.
- **src/lib/tg-store.tsx**:
    - Refatorar `books` para separar o "Banco Global de Obras" da "Biblioteca do Usuário".
    - Adicionar lógica de busca de obras existentes (título + autor) para evitar duplicidade, mas permitindo variações.
    - Implementar `userCategories` na Store (criar/editar/excluir).

## 2. Fluxo de Cadastro de Obra (Nova Obra)
- **src/routes/nova-obra.tsx**:
    - Adicionar campo de pesquisa inicial para buscar obras já cadastradas na Store.
    - Implementar formulário de cadastro manual completo:
        - Título e Autor (obrigatórios).
        - Páginas, Gênero, Sinopse (opcionais).
        - Upload de capa via dispositivo (remover URL).
        - Preview de capa com opção de troca/remoção.
        - Capa padrão elegante se nenhuma for fornecida.
    - Seleção de Gênero com opção "+ Criar gênero" (persistido na Store).
    - Seleção de Categorias Pessoais (multi-seleção).
    - Status Inicial (Quero ler, Lendo, Lido).

## 3. Biblioteca Real
- **src/routes/biblioteca.tsx**:
    - Atualizar filtros para usar os novos status e categorias.
    - Melhorar os cards da biblioteca para exibir progresso real e status.
    - Garantir que a persistência no `localStorage` suporte a nova estrutura de dados.

## 4. Detalhes da Obra e Progresso
- **src/routes/obra.$bookId.tsx**:
    - Exibir dados da obra (Sinopse, Gênero, Páginas).
    - Lógica de atualização de status e progresso que reflete na Biblioteca.
    - Manter o botão do Caderno funcional com o `bookId` correto.

## Detalhes Técnicos
- Armazenamento de imagens: Manter Base64 para `localStorage` no momento (limite de tamanho deve ser observado, sugerir compressão se necessário).
- IDs Únicos: Garantir que obras globais e entradas na biblioteca tenham IDs distintos e relacionados.
- Categorias: Implementar um sistema de tags simples que o usuário gerencia nas configurações ou no próprio cadastro.
