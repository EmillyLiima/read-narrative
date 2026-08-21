import coverDuna from "@/assets/cover-duna.jpg";
import coverFarol from "@/assets/cover-farol.jpg";
import coverKioto from "@/assets/cover-kioto.jpg";
import coverJardim from "@/assets/cover-jardim.jpg";

export const covers = {
  duna: coverDuna,
  farol: coverFarol,
  kioto: coverKioto,
  jardim: coverJardim,
};

export type BookStatus = "lendo" | "quero-ler" | "lido";
export type WorkKind = "Livro" | "Mangá" | "HQ" | "Fanfic" | "Webnovel";

export type EntryKind = "nota" | "citacao" | "memoria" | "resenha" | "foto";

export type Entry = {
  id: string;
  bookId: string;
  kind: EntryKind;
  date: string;
  text: string;
  page?: number | undefined;
  rating?: number | undefined;
  images?: string[];
  stickers?: string[];
  styles?: {
    bold?: boolean;
    italic?: boolean;
    isQuote?: boolean;
    isList?: boolean;
    isHeading?: boolean;
  };
};

export type Book = {
  id: string;
  title: string;
  author: string;
  kind: WorkKind;
  genre: string;
  pages: number;
  cover?: string | undefined;
  readers?: number | undefined;
  synopsis?: string | undefined;
  createdBy?: string;
  createdAt: string;
  globalRating?: number;
  addedCount: number;
  readingCount: number;
  completedCount: number;
};

export type UserBook = {
  bookId: string;
  status: BookStatus;
  currentPage: number;
  startedAt?: string | undefined;
  finishedAt?: string | undefined;
  rating?: number | undefined;
  isFavorite: boolean;
  personalCategories: string[];
};

export type Discussion = {
  id: string;
  clubId: string;
  title: string;
  unlockAtPercent: number;
  messages: { author: string; text: string }[];
};

export type Club = {
  id: string;
  name: string;
  theme: string;
  description: string;
  members: { name: string; percent: number }[];
  bookId: string;
  frequency: string;
  joined: boolean;
  meta?: {
    goal?: number;
    startDate?: string;
    isPublic?: boolean;
    memberLimit?: number;
    cover?: string;
  };
};

export const seedBooks: Book[] = [
  {
    id: "duna",
    title: "Duna",
    author: "Frank Herbert",
    kind: "Livro",
    genre: "Ficção científica",
    pages: 412,
    cover: covers.duna,
    readers: 12,
    synopsis: "Em um planeta de areia e profecias, uma família assume o controle da especiaria mais valiosa do universo.",
    createdAt: "2026-01-01",
    addedCount: 45,
    readingCount: 12,
    completedCount: 8,
  },
  {
    id: "kioto",
    title: "Ventos de Kioto",
    author: "Haru Mizuno",
    kind: "Mangá",
    genre: "Drama",
    pages: 192,
    cover: covers.kioto,
    readers: 5,
    synopsis: "Volume 3. Uma jornada silenciosa entre montanhas, memórias e recomeços.",
    createdAt: "2026-02-15",
    addedCount: 22,
    readingCount: 5,
    completedCount: 15,
  },
  {
    id: "farol",
    title: "A Casa do Farol",
    author: "Clara Nogueira",
    kind: "Livro",
    genre: "Mistério",
    pages: 288,
    cover: covers.farol,
    readers: 8,
    synopsis: "Alguns lugares não se encontram no mapa.",
    createdAt: "2026-03-20",
    addedCount: 30,
    readingCount: 8,
    completedCount: 2,
  },
  {
    id: "jardim",
    title: "O Jardim das Palavras",
    author: "Marina Alvim",
    kind: "Livro",
    genre: "Fantasia",
    pages: 336,
    cover: covers.jardim,
    readers: 21,
    synopsis: "Uma biblioteca suspensa no céu guarda todas as histórias que ninguém contou.",
    createdAt: "2026-04-10",
    addedCount: 55,
    readingCount: 4,
    completedCount: 21,
  },
];

export const seedUserBooks: UserBook[] = [
  {
    bookId: "duna",
    status: "lendo",
    currentPage: 218,
    isFavorite: true,
    personalCategories: ["Favoritos", "Ficção Científica"],
  },
  {
    bookId: "kioto",
    status: "lendo",
    currentPage: 64,
    isFavorite: false,
    personalCategories: ["Mangás"],
  },
  {
    bookId: "farol",
    status: "quero-ler",
    currentPage: 0,
    isFavorite: false,
    personalCategories: ["Suspense"],
  },
  {
    bookId: "jardim",
    status: "lido",
    currentPage: 336,
    rating: 5,
    isFavorite: true,
    personalCategories: ["Favoritos"],
  },
];

export const seedEntries: Entry[] = [
  {
    id: "e1",
    bookId: "duna",
    kind: "nota",
    date: "2026-08-18",
    text: "Eu não esperava gostar tanto desse personagem.",
    page: 180,
  },
  {
    id: "e2",
    bookId: "duna",
    kind: "citacao",
    date: "2026-08-19",
    text: "Não devo ter medo. O medo é o assassino da mente.",
    page: 201,
  },
  {
    id: "e3",
    bookId: "duna",
    kind: "memoria",
    date: "2026-08-20",
    text: "Li dois capítulos no ônibus, com chuva na janela. Foi bom.",
    page: 218,
  },
  {
    id: "e4",
    bookId: "jardim",
    kind: "resenha",
    date: "2026-07-02",
    text: "Terminei com aquela sensação de querer voltar ao começo. Um livro sobre o que guardamos.",
    rating: 5,
  },
];

export const seedClubs: Club[] = [
  {
    id: "fantasia",
    name: "Clube Fantasia",
    theme: "Fantasia e ficção",
    description:
      "Para quem gosta de mundos fantásticos e histórias que fazem você esquecer da realidade.",
    frequency: "Um livro por mês",
    bookId: "duna",
    joined: true,
    members: [
      { name: "Emilly", percent: 53 },
      { name: "Ana", percent: 62 },
      { name: "João", percent: 39 },
      { name: "Rafa", percent: 71 },
    ],
  },
  {
    id: "silencioso",
    name: "Leitura Silenciosa",
    theme: "Contemporâneo",
    description: "Encontros curtos, leituras longas. Sem pressa e sem metas impossíveis.",
    frequency: "Duas semanas por obra",
    bookId: "farol",
    joined: false,
    members: [
      { name: "Bia", percent: 20 },
      { name: "Caio", percent: 12 },
    ],
  },
];

export const seedDiscussions: Discussion[] = [
  {
    id: "d1",
    clubId: "fantasia",
    title: "Capítulos 1–5 · A chegada",
    unlockAtPercent: 10,
    messages: [
      { author: "Ana", text: "A abertura já entrega o tom do livro inteiro." },
      { author: "João", text: "Demorei pra entrar, mas o cap. 4 me pegou." },
    ],
  },
  {
    id: "d2",
    clubId: "fantasia",
    title: "Capítulos 6–12 · O deserto",
    unlockAtPercent: 30,
    messages: [{ author: "Rafa", text: "A descrição da travessia é o melhor trecho até aqui." }],
  },
  {
    id: "d3",
    clubId: "fantasia",
    title: "Capítulo 15 · A virada",
    unlockAtPercent: 62,
    messages: [{ author: "Ana", text: "Não consigo falar disso sem estragar. Corram pra cá." }],
  },
  {
    id: "d4",
    clubId: "fantasia",
    title: "Final · Últimas páginas",
    unlockAtPercent: 92,
    messages: [{ author: "Bia", text: "Terminei ontem e continuo pensando." }],
  },
  {
    id: "d5",
    clubId: "silencioso",
    title: "Primeiras impressões",
    unlockAtPercent: 5,
    messages: [{ author: "Bia", text: "Comecei hoje, a atmosfera é ótima." }],
  },
];

export const communityFeed = [
  { id: "u1", name: "Maria Clara", action: "citou uma frase em", subject: "O Jardim das Palavras", when: "há 12 min", content: "A memória é o que guardamos quando nada mais resta." },
  { id: "u2", name: "Marcos V.", action: "terminou a leitura de", subject: "Duna", when: "há 1 h", rating: 5 },
  { id: "u3", name: "Ana Clara", action: "está lendo", subject: "Percy Jackson", when: "há 5 h" },
  { id: "u4", name: "Lúcia", action: "entrou no clube", subject: "Leitura Silenciosa", when: "há 3 h" },
];


export const discoverLists = [
  {
    title: "Para noites longas",
    subtitle: "Mistério e atmosfera",
    items: ["A Casa do Farol", "O Hóspede de Junho", "Cartas do Inverno"],
  },
  {
    title: "Mundos para se perder",
    subtitle: "Fantasia",
    items: ["O Jardim das Palavras", "Duna", "A Torre de Vidro"],
  },
  {
    title: "Leituras curtas",
    subtitle: "Menos de 200 páginas",
    items: ["Ventos de Kioto", "Pequenas Marés", "Diário de um Verão"],
  },
];

export const genres = [
  "Fantasia",
  "Romance",
  "Mistério",
  "Ficção científica",
  "Drama",
  "Poesia",
  "Não ficção",
  "Terror",
];

export const workKinds: WorkKind[] = ["Livro", "Mangá", "HQ", "Fanfic", "Webnovel"];

export const percent = (pages: number, current: number) =>
  pages > 0 ? Math.min(100, Math.round((current / pages) * 100)) : 0;

export const statusLabel: Record<BookStatus, string> = {
  lendo: "Lendo agora",
  "quero-ler": "Quero ler",
  lido: "Lido",
};

export const entryLabel: Record<EntryKind, string> = {
  nota: "Anotação",
  citacao: "Citação",
  memoria: "Memória",
  resenha: "Resenha",
  foto: "Foto",
};

export const formatDate = (iso: string) => {
  const d = new Date(iso + "T12:00:00");
  return d.toLocaleDateString("pt-BR", { day: "numeric", month: "long" });
};
