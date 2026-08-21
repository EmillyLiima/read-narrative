# Plano de Implementação: Trilha de Leitura — Reforço de Funcionalidades e Fluxos

Este plano visa transformar o protótipo visual do "Trilha de Leitura" em um aplicativo funcional e conectado, focando em autenticação, perfil social, caderno de leitura interativo e sistema de clubes.

## Alterações Propostas

### 1. Autenticação e Configurações
- **Implementar fluxos de Auth**: Criar rotas para `/auth/login`, `/auth/cadastro` e `/auth/recuperar-senha`.
- **Tela de Configurações**: Criar `/configuracoes` com abas para Conta, Perfil e Preferências.
- **Integração**: Adicionar suporte a `reader` no `TgProvider` para persistir dados do usuário.

### 2. Perfil e Social
- **Perfil Aprimorado**: Expandir `src/routes/perfil.tsx` para incluir seguidores, seguindo e estatísticas visuais.
- **Perfis de Terceiros**: Criar rota `/perfil/$username` para visualizar outros leitores e segui-los.
- **Comunidade Conectada**: Atualizar `src/routes/comunidade.tsx` para mostrar atividades reais das pessoas seguidas.

### 3. Caderno de Leitura Funcional
- **Editor de Registro**: Criar um componente modal ou página para "Novo Registro" permitindo selecionar tipo (nota, citação, memória), adicionar texto e fotos.
- **Timeline Interativa**: Refinar a exibição do caderno na página da obra para ser uma linha do tempo rica em detalhes.

### 4. Ofensiva e Estatísticas
- **Tela de Ofensiva**: Criar `/ofensiva` com calendário mensal de leitura e metas diárias.
- **Estatísticas Editoriais**: Criar `/estatisticas` com gráficos minimalistas de páginas lidas e gêneros.

### 5. Clubes e Discussões
- **Área de Clubes**: Implementar `/clubes` com "Meus Clubes" e "Descobrir".
- **Criação de Clube**: Formulário em `/clubes/novo`.
- **Página do Clube**: Detalhes em `/clube/$clubId` com progresso coletivo e discussões protegidas contra spoilers (baseadas no progresso do usuário).

### 6. Integração de Dados
- **Conectividade**: Garantir que o progresso de leitura afete a visibilidade das discussões e as estatísticas do perfil.
- **Estado Global**: Expandir `src/lib/tg-store.tsx` para gerenciar seguidores e participações em clubes.

## Detalhes Técnicos
- **Estado**: Continuidade do uso de `localStorage` via `TgProvider` para persistência no protótipo.
- **Roteamento**: TanStack Router para navegação mobile-first fluida.
- **Componentes**: Utilização de `shadcn/ui` customizado com o tema Creme & Verde Sálvia.
- **Gráficos**: Uso de Recharts para estatísticas elegantes.

## Próximos Passos
1. Implementar rotas de Autenticação.
2. Criar a tela de Configurações.
3. Expandir o Perfil com abas de Seguidores/Seguindo.
4. Implementar o editor de Caderno de Leitura.
5. Desenvolver a lógica de Clubes e Discussões com trava de spoiler.
