# Honpage · Diário de leitura

Projeto de graduação em desenvolvimento na Fatec Ourinhos. O Honpage reúne biblioteca pessoal, diário e acompanhamento do progresso de leitura em uma interface pensada para celular.

Desenvolvi as interfaces e as funcionalidades do aplicativo com React, TypeScript e Tailwind CSS, com apoio do Lovable na prototipação. A especificação abaixo descreve a proposta do projeto, incluindo recursos planejados.

# TG — Aplicativo de Leitura

## 1. Conceito

Criar um aplicativo mobile de leitura que acompanhe o usuário durante toda a experiência de uma história.

O aplicativo deve reunir em um único lugar:

- descoberta de histórias;

- organização da biblioteca;

- acompanhamento da leitura;

- registro da experiência pessoal;

- criação de memórias;

- manutenção do hábito de leitura;

- interação com outros leitores;

- clubes de leitura.

O livro é o elemento central do aplicativo.

A experiência não deve ser dividida em sistemas independentes. Todas as funcionalidades devem se conectar à leitura.

---

# 2. Objetivo do aplicativo

O aplicativo deve permitir que o usuário:

1. encontre uma história;

2. adicione à sua biblioteca;

3. comece a leitura;

4. acompanhe seu progresso;

5. registre pensamentos e memórias;

6. mantenha uma rotina de leitura;

7. compartilhe sua experiência;

8. participe de uma comunidade;

9. termine a leitura;

10. guarde a experiência daquela história;

11. encontre sua próxima leitura.

A experiência deve formar um ciclo:

**Descobrir → Escolher → Ler → Registrar → Compartilhar → Descobrir novamente**

---

# 3. Público

O aplicativo é voltado principalmente para jovens leitores e leitores frequentes que:

- gostam de descobrir novas histórias;

- querem acompanhar suas leituras;

- gostam de registrar suas experiências;

- gostam de compartilhar opiniões;

- participam ou gostariam de participar de clubes de leitura;

- querem desenvolver uma rotina de leitura.

O aplicativo não deve ser limitado apenas a livros físicos.

Dependendo da implementação, o usuário poderá cadastrar diferentes tipos de obras, como:

- livros;

- mangás;

- HQs;

- fanfics;

- webnovels;

- outros formatos de leitura.

---

# 4. Problema

Atualmente, diferentes partes da experiência de leitura costumam estar espalhadas entre diferentes plataformas.

O usuário pode:

- descobrir uma obra em uma rede social;

- registrar a obra em um aplicativo;

- acompanhar o progresso em outro lugar;

- guardar citações em notas;

- escrever uma resenha em outra plataforma;

- conversar sobre a história em grupos;

- procurar uma nova recomendação novamente nas redes sociais.

Isso fragmenta a experiência.

O aplicativo busca reunir essas etapas em um único ambiente.

---

# 5. Diferencial

O aplicativo não deve ser apenas:

- uma biblioteca digital;

- um catálogo de livros;

- um diário;

- uma rede social;

- um clube de leitura;

- um aplicativo de metas.

O diferencial está em conectar essas experiências através da própria leitura.

O livro funciona como o centro da experiência.

---

# 6. Experiência central

Ao entrar em uma obra, o usuário deve encontrar tudo relacionado àquela leitura.

Exemplo:

## Duna

Frank Herbert

### Progresso

47%

Página 218 de 412

**Continuar leitura**

### Minha experiência

Anotações pessoais

Citações

Fotos

Memórias

Avaliação

Resenha

### Minha rotina

8 dias de ofensiva

Última leitura: hoje

### Comunidade

12 pessoas lendo

### Clube

Clube de Fantasia

Discussões disponíveis de acordo com o progresso do usuário.

---

# 7. Estrutura principal do aplicativo

O aplicativo terá cinco áreas principais:

## 1. Início

Acompanhar a leitura atual e as atividades mais relevantes.

## 2. Biblioteca

Organizar as obras do usuário.

## 3. Descobrir

Encontrar novas histórias e recomendações.

## 4. Comunidade

Interagir com outros leitores e participar de clubes.

## 5. Perfil

Visualizar a identidade e a história do usuário como leitor.

---

# 8. Início

A Home deve parecer uma tela de aplicativo, não um dashboard.

A prioridade é mostrar o que é relevante naquele momento.

### Elementos principais

- saudação;

- leitura atual;

- capa da obra;

- progresso;

- botão "Continuar lendo";

- ofensiva;

- atividade recente;

- acesso rápido ao caderno;

- recomendações ou atividades da comunidade.

### Exemplo

"Boa tarde, Emilly."

**Você está lendo**

[CAPA]

Duna

47% concluído

**Continuar lendo**

🔥 8 dias de leitura

"Você adicionou uma nova anotação ontem."

A Home deve ser vertical e confortável para uso com uma mão.

---

# 9. Biblioteca

A biblioteca deve organizar as obras do usuário.

### Categorias principais

**Lendo agora**

**Quero ler**

**Lidos**

### Informações

Cada obra pode apresentar:

- capa;

- título;

- autor;

- progresso;

- status;

- avaliação.

### Adicionar obra

O usuário poderá:

- pesquisar uma obra;

- cadastrar manualmente;

- adicionar capa;

- informar título;

- informar autor;

- informar quantidade de páginas;

- escolher gênero;

- escolher tipo de obra.

O cadastro manual é importante para permitir obras que não estejam em uma base externa.

---

# 10. Página da obra

Essa é uma das telas mais importantes do aplicativo.

Ela deve funcionar como o centro de todas as informações relacionadas à leitura.

### Cabeçalho

- capa;

- título;

- autor;

- tipo de obra;

- status.

### Progresso

- porcentagem;

- página atual;

- total de páginas;

- atualização de progresso;

- botão para continuar leitura.

### Caderno

Área para registrar:

- anotações;

- pensamentos;

- citações;

- fotos;

- memórias;

- avaliações;

- resenha.

O usuário deve sentir que está construindo um registro pessoal daquela leitura.

---

# 11. Caderno de leitura

O caderno deve ter personalidade própria, mas continuar parecendo parte do aplicativo.

A inspiração visual pode vir de:

- páginas de livros;

- papel;

- diários;

- anotações;

- fotografias;

- pequenas ilustrações;

- aquarela.

O usuário poderá criar diferentes registros durante uma leitura.

Exemplo:

### 18 de agosto

"Eu não esperava gostar tanto desse personagem."

★★★★★

[foto]

"Citação favorita"

> Texto da citação.

Os registros devem formar uma memória cronológica da leitura.

---

# 12. Ofensiva

O aplicativo terá um sistema de ofensiva de leitura.

A ofensiva serve para incentivar constância.

Exemplo:

🔥 8 dias

"Você leu hoje."

Também poderá existir uma meta pessoal:

- minutos por dia;

- páginas por dia;

- outro objetivo configurável.

A gamificação deve ser discreta.

O objetivo não é transformar leitura em competição.

---

# 13. Comunidade

A comunidade deve ser relacionada à leitura.

Não deve parecer uma rede social genérica.

O usuário poderá:

- adicionar amigos;

- acompanhar leituras;

- comentar;

- compartilhar avaliações;

- compartilhar experiências;

- participar de clubes.

Exemplos de atividade:

"Maria terminou Duna."

"João está lendo Percy Jackson."

"Ana publicou uma nova resenha."

---

# 14. Clubes

Usuários poderão criar e participar de clubes.

Cada clube terá:

- nome;

- imagem;

- descrição;

- tema;

- quantidade de participantes;

- frequência de leitura;

- livro atual;

- progresso coletivo;

- membros;

- discussões.

### Exemplo

## Clube Fantasia

"Para quem gosta de mundos fantásticos e histórias que fazem você esquecer da realidade."

12 participantes

Leitura atual:

**Duna**

### Jornada coletiva

Emilly — 47%

Ana — 62%

João — 39%

### Discussões

Capítulo 1

Capítulo 2

Capítulo 3

etc.

---

# 15. Sistema de spoilers

As discussões devem respeitar o progresso individual.

O usuário não deve receber automaticamente conteúdo de capítulos que ainda não alcançou.

Exemplo:

**Discussão do capítulo 15**

🔒 Você ainda não chegou nesta parte.

"Avance sua leitura para desbloquear esta discussão."

Isso permite que pessoas leiam em ritmos diferentes sem comprometer a experiência.

---

# 16. Descobrir

Área destinada à descoberta de novas histórias.

Pode apresentar:

- recomendações;

- listas temáticas;

- obras populares;

- recomendações de amigos;

- conteúdos da comunidade;

- gêneros;

- autores.

As recomendações devem considerar, futuramente:

- histórico de leitura;

- avaliações;

- gêneros;

- preferências;

- obras semelhantes.

---

# 17. Perfil

O perfil representa o usuário como leitor.

### Informações

- foto;

- nome;

- nome de usuário;

- biografia;

- livros lidos;

- páginas lidas;

- ofensiva;

- clubes;

- gêneros favoritos.

### Jornada

O usuário poderá visualizar sua evolução ao longo do tempo.

Exemplo:

**2026**

32 livros lidos

9.420 páginas

18 dias de maior ofensiva

Gêneros mais lidos:

Fantasia

Romance

Mistério

O visual deve ser mais editorial e pessoal do que um painel cheio de gráficos.

---

# 18. Identidade visual

A identidade deve combinar duas referências:

## Biblioteca antiga renovada

- literatura;

- livros;

- papel;

- elegância;

- aconchego;

- sensação de biblioteca.

## Diário artístico

- registros pessoais;

- aquarela;

- fotografias;

- pequenas ilustrações;

- escrita manual;

- memórias.

O resultado deve ser contemporâneo.

Não queremos reproduzir uma biblioteca antiga literalmente.

Não queremos transformar o aplicativo em um scrapbook infantil.

A ideia é:

**literário + aconchegante + sofisticado + artístico + moderno.**

---

# 19. Direção de cores

A paleta deve ser limitada.

A cor principal será:

### Azul-marinho

Utilizado para:

- navegação;

- títulos importantes;

- botões;

- elementos de destaque;

- identidade da marca.

### Creme

Será a base da interface.

Utilizado para:

- fundos;

- áreas de leitura;

- espaços de respiro.

As demais cores devem ser extremamente discretas.

Podem aparecer através de:

- pequenos elementos de aquarela;

- ilustrações;

- detalhes de destaque;

- estados de interface.

Evitar excesso de cores.

A interface não deve parecer colorida ou poluída.

---

# 20. Direção tipográfica

A tipografia deve transmitir uma sensação editorial.

### Títulos

Serifada elegante, com personalidade literária.

### Textos e interface

Sans-serif limpa e legível.

### Elementos pessoais

Pode ser utilizada uma fonte manuscrita de forma muito pontual, principalmente em:

- pequenas anotações;

- detalhes do caderno;

- frases decorativas.

A fonte manuscrita não deve ser usada para informações importantes da interface.

---

# 21. Direção de layout

Este projeto será desenvolvido pensando primeiro em **smartphones**.

Não queremos um site que simplesmente se adapta para celular.

Queremos um aplicativo que tenha sido pensado para uma tela de aproximadamente 390px.

### Princípios

- navegação inferior;

- conteúdo vertical;

- áreas fáceis de tocar;

- botões grandes o suficiente;

- poucas informações por bloco;

- hierarquia visual clara;

- uso confortável com uma mão;

- rolagem natural;

- elementos importantes próximos ao alcance do polegar.

---

# 22. O aplicativo NÃO deve parecer

- um site responsivo;

- um dashboard;

- uma loja de livros;

- uma cópia do Goodreads;

- uma cópia do Skoob;

- uma cópia do TikTok;

- uma rede social genérica;

- infantil;

- excessivamente gamificado;

- excessivamente colorido;

- poluído;

- corporativo.

---

# 23. MVP do TG

Como o projeto será desenvolvido por duas pessoas em aproximadamente dois meses, as funcionalidades principais precisam ser controladas.

### Prioridade máxima

- cadastro/login;

- perfil;

- biblioteca;

- cadastro de obras;

- progresso;

- caderno;

- avaliação;

- ofensiva;

- criação de clubes;

- participação em clubes;

- acompanhamento de progresso;

- discussões básicas.

### Prioridade secundária

- amigos;

- recomendações;

- feed;

- estatísticas avançadas;

- compartilhamento.

### Futuro

- vídeos;

- sistema de recomendação avançado;

- algoritmos de compatibilidade entre leitores;

- recursos sociais mais complexos.

---

# 24. Princípio principal do projeto

Antes de adicionar qualquer funcionalidade, devemos perguntar:

> **Isso melhora a experiência de leitura?**

Se não melhorar, a funcionalidade provavelmente não precisa fazer parte do aplicativo.

O objetivo não é criar o maior número possível de recursos.

O objetivo é criar uma experiência coerente.

---

# 25. Frase provisória

> **"Um espaço para viver, registrar e compartilhar histórias."**

Essa frase ainda não é definitiva.

Ela será revisada depois que o conceito visual e a experiência estiverem definidos.

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/b53f9e5f-b066-4255-b77e-6bc844f79259).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
