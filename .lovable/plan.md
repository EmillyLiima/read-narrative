# Plano de Implementação — Administração de Clubes (Prompt 9B.2)

Vamos adicionar controles administrativos aos clubes, permitindo que o criador (admin) gerencie o livro atual, membros e discussões.

## Alterações Sugeridas

### 1. `src/lib/tg-store.tsx` (Backend/Store)
- **Atualizar `updateClub`**: Criar função para permitir que o administrador edite os dados do clube (nome, descrição, livro atual, etc.).
- **Atualizar `removeMember`**: Criar função para que o administrador remova membros (exceto a si mesmo).
- **Atualizar `deleteClub`**: Criar função para excluir o clube.
- **Segurança**: Validar em todas as funções administrativas se o `reader.id` coincide com o `adminId` do clube.
- **Discussões**: Adicionar funções `updateDiscussion` e `deleteDiscussion`.

### 2. `src/routes/clube.$clubId.tsx` (Interface do Clube)
- **Botão Administrativo**: Mostrar um botão "Configurações" ou "Administrar" no cabeçalho se `club.adminId === reader.id`.
- **Nova Rota ou Modal**: Criar uma interface para as opções administrativas (Editar Clube, Gerenciar Membros, etc.).
- **Troca de Livro**: Interface para selecionar uma obra do banco de obras para ser o livro atual do clube.
- **Gestão de Discussões**: Permitir que o admin edite ou exclua discussões existentes.

### 3. `src/routes/clube.$clubId.admin.tsx` (Nova Rota ou Sub-telas)
- Implementar as telas de formulário para edição do clube.
- Lista de membros com opção de remover.

### 4. `src/routes/index.tsx`
- Atualizar o status para o Prompt 9B.2.

## Testes Passo a Passo
1. Criar um novo clube e verificar se o `adminId` é o do usuário logado.
2. Acessar o clube recém-criado e ver o botão de administração.
3. Alterar o livro atual do clube e verificar se a capa e a jornada coletiva mudaram.
4. Tentar acessar a administração de um clube onde não é admin e verificar se o botão está oculto.
5. Criar e depois excluir uma discussão como admin.
