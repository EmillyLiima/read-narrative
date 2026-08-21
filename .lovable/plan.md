# Plano de Implementação - Perfil, Configurações e Conta

Nesta etapa, focaremos em transformar a página de Perfil em um verdadeiro hub de identidade literária e estatísticas reais, além de organizar as configurações e gerenciar a sessão do usuário (Logout).

## Alterações de Dados (Store)
- Adicionar campo `avatar` e `email` ao objeto `Reader` no `initialState` de `src/lib/tg-store.tsx`.
- Implementar a função `logout` no store para limpar o `localStorage` e resetar o estado.

## Perfil (`src/routes/perfil.tsx`)
- **Cabeçalho:** Adicionar botões "Editar Perfil" e "Configurações" logo abaixo da bio.
- **Estatísticas Reais:** Vincular os contadores de "Seguidores", "Seguindo", "Livros lidos" e "Páginas lidas" aos dados reais do store e torná-los clicáveis (redirecionando para as respectivas telas filtradas).
- **Jornada Literária:** Melhorar a seção de estatísticas com contagens de livros no ano, gêneros mais lidos e dias de leitura.
- **Gráficos:** Implementar gráficos simples de barras (Páginas por mês) e distribuição de gêneros usando componentes Tailwind puros ou mini-helpers.
- **Livros & Clubes:** Seções "Minha leitura" (atual, últimos concluídos, lista de desejos) e "Meus clubes", puxando dados da biblioteca e participações reais.
- **Botão Sair:** Adicionar o botão "Sair da conta" no final da página com modal de confirmação.

## Configurações (`src/routes/configuracoes.tsx`)
- Organizar a página em seções verticais claras: Conta (Email, Senha), Perfil (Privacidade), Notificações e Preferências.
- **Email:** Exibir o email apenas nesta tela.
- **Segurança:** Preparar fluxos de alteração de senha e recuperação de conta.
- **Privacidade:** Adicionar switches para controlar a visibilidade do perfil e atividades.

## Edição de Perfil
- Implementar um modal ou nova rota para edição de Foto, Nome, Username e Bio, integrando com `updateReader`.

## Perfil Público (`src/routes/perfil.$userId.tsx`)
- Garantir que dados sensíveis (email, configurações) não sejam exibidos para terceiros.
- Manter apenas informações públicas e botão de Seguir.

## Técnica
- **Mobile-first:** Uso de listas agrupadas e botões grandes para toque.
- **Persistência:** Garantir que todas as edições sejam salvas no `localStorage` via Store.
