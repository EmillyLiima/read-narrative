# Plano de Implementação: Real Book Database & Sketchbook Literário

O objetivo é transformar o aplicativo em uma plataforma robusta com um banco de dados de obras real, biblioteca desacoplada do estado global e um diário de leitura artístico (Sketchbook).

## 1. Evolução do Modelo de Dados
- Separar `Book` (metadados globais) de `UserBook` (estado pessoal do usuário).
- Atualizar `src/lib/tg-data.ts` com os novos tipos e helpers.
- Refatorar `src/lib/tg-store.tsx` para gerenciar as duas coleções de forma independente.

## 2. Banco de Obras e Cadastro Manual
- Criar fluxo de registro manual em `src/routes/nova-obra.tsx` sem depender de URLs externas para capas (usar upload local).
- Implementar suporte a gêneros personalizados e categorias dinâmicas.

## 3. Sketchbook Literário (Caderno de Leitura)
- Transformar `src/routes/novo-registro.tsx` em uma experiência criativa.
- Adicionar suporte a múltiplos estilos de texto (H, B, I, Citação), stickers decorativos e múltiplas fotos.
- Usar texturas de papel e fontes cursivas para dar aspecto de "diário físico".

## 4. Integração e UI
- Atualizar a página da obra (`src/routes/obra.$bookId.tsx`) para refletir o progresso real e exibir a timeline do Sketchbook.
- Corrigir rotas de Perfil e Clubes para ler os dados do novo modelo desacoplado.
- Garantir que a paleta Sage Green seja aplicada consistentemente.

## Detalhes Técnicos
- Persistência: Continuar usando `localStorage` com versionamento de schema.
- Navegação: Uso de `searchParams` no TanStack Router para controlar estados de abas e contexto de livros.
- Performance: Otimizar o carregamento de imagens em Base64 no store.
