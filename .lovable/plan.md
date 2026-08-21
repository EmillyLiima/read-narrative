# Plano de Implementação: Ofensiva e Estatísticas de Leitura

Este plano detalha a implementação do sistema de Ofensiva e Estatísticas literárias, focando na precisão dos dados, design mobile-first e integração com o ecossistema existente.

## 1. Infraestrutura de Dados e Lógica Core
- **Esquema de Atividade**: Expandir a lógica de `Activity` para ser a fonte da verdade da Ofensiva.
- **Cálculo da Ofensiva**: Implementar funções no `tg-store.tsx` para calcular a sequência atual (dias consecutivos com atividade válida) e o recorde histórico.
- **Meta Diária**: Adicionar `dailyGoalProgress` e a configuração da meta (páginas ou sessões) ao estado do `Reader`.

## 2. Nova Rota: Ofensiva (/ofensiva)
- **Visual Principal**: Destaque para o número de dias e o recorde histórico com uma estética editorial.
- **Calendário de Leitura**: Componente de calendário mensal com intensidades de cor baseadas no volume de leitura diária.
- **Progresso da Meta**: Visualização da meta diária com barra de progresso e feedback de conclusão.

## 3. Nova Rota: Estatísticas (/estatisticas)
- **Dashboard Evolutivo**: Visão geral de livros lidos, páginas totais e tempo de leitura.
- **Gráficos Reais**:
  - Evolução mensal de páginas lidas (Gráfico de colunas).
  - Distribuição por gênero (Gráfico de pizza/rosca ou lista percentual).
  - Autores mais lidos.
- **Retrospectiva Editorial**: "Minha jornada até aqui" com marcos como primeiro livro, livro mais longo e mês mais produtivo.
- **Filtros Temporais**: Alternância entre "Mês", "Ano" e "Todo o período".

## 4. Integração e UI
- **Perfil**: Adicionar o resumo da ofensiva (🔥 X dias) com link para a página completa.
- **Home**: Pequeno widget de meta diária/ofensiva para feedback imediato.
- **Estados Vazios**: Mensagens motivadoras para novos usuários sem dados.

## Detalhes Técnicos
- **Validadores de Atividade**: 
  - Registrar sessão/progresso.
  - Criar registro no caderno.
  - *Não considerar apenas abrir o app.*
- **Componentes**: Uso de `recharts` ou componentes customizados via Tailwind para gráficos leves.
- **Persistence**: Garantir que o `lastRead` e a ofensiva sejam salvos corretamente no `localStorage` via Store.
