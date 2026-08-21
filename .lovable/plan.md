# Plano de Implementação: Trilha de Leitura — Correções Funcionais

Este plano foca na transformação do protótipo visual em um sistema funcional e persistente, mantendo a identidade visual "Creme & Sage Green" e a experiência mobile-first.

## 1. Caderno (Sketchbook Literário)
- **Editor Funcional**: Melhorar `src/routes/novo-registro.tsx` para incluir suporte real a estilos (negrito, itálico, listas) e upload de imagens (persistidas como Base64 ou URLs temporárias no `localStorage`).
- **Persistência**: Garantir que o botão "Salvar" registre os dados no `TgProvider` e redirecione corretamente.
- **Visual Timeline**: Refinar a exibição dos registros na página da obra e na timeline geral para parecerem páginas de um diário físico/sketchbook.

## 2. Gestão de Obras e Biblioteca
- **Upload de Capa**: Remover a entrada por URL em `src/routes/nova-obra.tsx` e implementar um seletor de arquivo que converte para Base64.
- **Persistência Real**: Toda obra cadastrada será salva no estado global com IDs únicos.
- **Filtros e Categorias**: Implementar a lógica de filtragem por status e permitir a criação de "Tags/Coleções" personalizadas.

## 3. Clubes e Discussões Dinâmicas
- **Criação de Clubes**: Implementar o formulário de criação de clubes com todos os campos solicitados (meta de leitura, livro atual, etc.).
- **Sistema de Spoilers**: A lógica de desbloqueio de discussões será baseada no `currentPage` do usuário vs. `unlockAtPercent` da discussão.
- **Participação Real**: O botão "Participar" atualizará o estado global do usuário.

## 4. Social e Perfil
- **Atividades Reais**: Substituir o feed estático por eventos gerados pelas ações do usuário e de "usuários seguidos" (simulados via seeds, mas com lógica de filtro).
- **Evolução Literária**: Criar componentes de gráficos (usando SVG simples ou bibliotecas leves) para "Páginas por mês" e "Distribuição de Gêneros" no perfil.
- **Configurações**: Implementar a tela de configurações separada do perfil, com fluxos de saída e edição de dados sensíveis.

## 5. Ofensiva e Gamificação
- **Cálculo da Ofensiva**: Aumentar a ofensiva automaticamente quando um registro de leitura for feito em dias consecutivos.
- **Calendário de Leitura**: Exibir os dias em que o usuário registrou progresso.

## Detalhes Técnicos
- **Estado**: Expansão do `TgProvider` em `src/lib/tg-store.tsx` para suportar as novas entidades e relações.
- **Componentes**: Criação de `EditorMinimal`, `FilePicker` e `EvolutionChart`.
- **Navegação**: Ajustes no `AppShell` para garantir que telas de Auth e Configurações não mostrem a barra inferior indesejada.

---
*Foco na integração total: uma página lida deve refletir instantaneamente na ofensiva, na atividade social e no desbloqueio do clube.*
