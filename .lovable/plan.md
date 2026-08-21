# Plano de Implementação: Autenticação e Fluxo de Entrada

Implementar o fluxo completo de autenticação (Login, Cadastro, Recuperação) e proteção de rotas no aplicativo Trilha de Leitura, mantendo a identidade visual verde pastel e o foco mobile-first.

## 1. Estrutura de Dados e Estado
- Atualizar `src/lib/tg-store.tsx` para incluir `isAuthenticated` no estado.
- Adicionar funções `login`, `signup`, `recoverPassword` e `resetPassword` no store.
- Garantir que `reader` e todos os dados relacionados (UserBooks, Entries, etc.) sejam associados ao usuário logado.

## 2. Proteção de Rotas e Navegação
- Modificar `src/routes/__root.tsx` e `src/components/tg/AppShell.tsx` para ocultar a navegação em rotas públicas.
- Implementar um componente de guarda ou lógica em `TgProvider` para redirecionar usuários não autenticados das rotas privadas para `/auth/login`.

## 3. Telas Públicas
- **Página Inicial Pública**: Criar uma nova rota raiz ou ajustar a existente para mostrar apenas a abertura do app com botões de "Entrar" e "Criar Conta".
- **Login (/auth/login)**: Formulário com e-mail/senha, tratamento de erros amigáveis e redirecionamento pós-login.
- **Cadastro (/auth/cadastro)**: Fluxo de registro completo (nome, username, e-mail, senha, confirmação) com validações.
- **Recuperação (/auth/recuperar-senha)**: Interface simples para solicitação de recuperação de conta.

## 4. Integração de Logout
- Conectar o botão "Sair da conta" no Perfil à função `logout` do store, garantindo a limpeza do estado e redirecionamento.

---

### Detalhes Técnicos
- Utilizar `localStorage` para persistir o estado de autenticação fictício (preparando para backend real).
- Estilização seguindo a paleta sage green (#A8B9A5) e componentes shadcn/ui.
- Rotas TanStack Router com redirecionamentos inteligentes.
