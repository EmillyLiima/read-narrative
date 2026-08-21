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
  userId: string;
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
  isPublic?: boolean;
};

export type ActivityType = 
  | "started_reading" 
  | "updated_progress" 
  | "finished_reading" 
  | "rated_book" 
  | "added_to_library"
  | "created_entry"
  | "joined_club"
  | "created_club";

export type Activity = {
  id: string;
  userId: string;
  userName: string;
  userAvatar?: string | undefined;
  type: ActivityType;
  bookId?: string | undefined;
  clubId?: string | undefined;
  entryId?: string | undefined;
  createdAt: string;
  data?: {
    progress?: number | undefined;
    rating?: number | undefined;
    text?: string | undefined;
    bookTitle?: string | undefined;
    clubName?: string | undefined;
  } | undefined;
};

export type User = {
  id: string;
  name: string;
  username: string;
  avatar?: string | undefined;
  bio: string;
  followersCount: number;
  followingCount: number;
  booksRead: number;
  pagesRead: number;
  isPublic: boolean;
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
  userId: string;
};

export type Comment = {
  id: string;
  discussionId: string;
  userId: string;
  authorName: string;
  text: string;
  date: string;
};

export type Discussion = {
  id: string;
  clubId: string;
  userId: string;
  authorName: string;
  title: string;
  text: string;
  unlockAtPercent: number;
  createdAt: string;
  commentsCount: number;
};

export type Club = {
  id: string;
  name: string;
  theme: string;
  description: string;
  rules?: string;
  members: { name: string; userId: string; percent: number; avatar?: string }[];
  bookId: string;
  nextBookId?: string;
  adminId: string;
  frequency: string;
  joined: boolean;
  isPublic: boolean;
  meta?: {
    goal?: number;
    startDate?: string;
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
    userId: "u0",
  },
  {
    bookId: "kioto",
    status: "lendo",
    currentPage: 64,
    isFavorite: false,
    personalCategories: ["Mangás"],
    userId: "u0",
  },
  {
    bookId: "farol",
    status: "quero-ler",
    currentPage: 0,
    isFavorite: false,
    personalCategories: ["Suspense"],
    userId: "u0",
  },
  {
    bookId: "jardim",
    status: "lido",
    currentPage: 336,
    rating: 5,
    isFavorite: true,
    personalCategories: ["Favoritos"],
    userId: "u0",
  },
];

export const seedEntries: Entry[] = [
  {
    id: "e1",
    bookId: "duna",
    userId: "u0",
    kind: "nota",
    date: "2026-08-18",
    text: "Eu não esperava gostar tanto desse personagem.",
    page: 180,
  },
  {
    id: "e2",
    bookId: "duna",
    userId: "u0",
    kind: "citacao",
    date: "2026-08-19",
    text: "Não devo ter medo. O medo é o assassino da mente.",
    page: 201,
  },
  {
    id: "e3",
    bookId: "duna",
    userId: "u0",
    kind: "memoria",
    date: "2026-08-20",
    text: "Li dois capítulos no ônibus, com chuva na janela. Foi bom.",
    page: 218,
  },
  {
    id: "e4",
    bookId: "jardim",
    userId: "u0",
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
    adminId: "u1", // adminId seed compatível
    isPublic: true,
    members: [
      { name: "Emilly", userId: "u0", percent: 53 },
      { name: "Ana", userId: "u1", percent: 62 },
      { name: "João", userId: "u2", percent: 39 },
      { name: "Rafa", userId: "u3", percent: 71 },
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
    adminId: "u4",
    isPublic: true,
    members: [
      { name: "Bia", userId: "u4", percent: 20 },
      { name: "Caio", userId: "u5", percent: 12 },
    ],
  },
];

export const seedDiscussions: Discussion[] = [
  {
    id: "d1",
    clubId: "fantasia",
    userId: "u1",
    authorName: "Ana",
    title: "Capítulos 1–5 · A chegada",
    text: "O que acharam do primeiro contato com Arrakis?",
    unlockAtPercent: 10,
    createdAt: "2026-08-15",
    commentsCount: 2,
  },
  {
    id: "d2",
    clubId: "fantasia",
    userId: "u3",
    authorName: "Rafa",
    title: "Capítulos 6–12 · O deserto",
    text: "A descrição da travessia é o melhor trecho até aqui.",
    unlockAtPercent: 30,
    createdAt: "2026-08-16",
    commentsCount: 0,
  },
];

export const seedComments: Comment[] = [
  {
    id: "c1",
    discussionId: "d1",
    userId: "u1",
    authorName: "Ana",
    text: "A abertura já entrega o tom do livro inteiro.",
    date: "2026-08-15",
  },
  {
    id: "c2",
    discussionId: "d1",
    userId: "u2",
    authorName: "João",
    text: "Demorei pra entrar, mas o cap. 4 me pegou.",
    date: "2026-08-15",
  },
];

export const seedUsers: User[] = [
  {
    id: "u1",
    name: "Maria Clara",
    username: "@mclara",
    avatar: undefined,
    bio: "Amante de clássicos e café.",
    followersCount: 152,
    followingCount: 89,
    booksRead: 45,
    pagesRead: 12400,
    isPublic: true,
  },
  {
    id: "u2",
    name: "Marcos V.",
    username: "@marcos.v",
    avatar: undefined,
    bio: "Ficção científica é o meu refúgio.",
    followersCount: 88,
    followingCount: 120,
    booksRead: 32,
    pagesRead: 9800,
    isPublic: true,
  },
  {
    id: "u3",
    name: "Ana Clara",
    username: "@anaclara.books",
    avatar: undefined,
    bio: "Lendo tudo o que posso.",
    followersCount: 210,
    followingCount: 150,
    booksRead: 67,
    pagesRead: 18500,
    isPublic: true,
  },
  {
    id: "u4",
    name: "Lúcia",
    username: "@lucia_leitora",
    avatar: undefined,
    bio: "Silêncio e um bom livro.",
    followersCount: 45,
    followingCount: 50,
    booksRead: 12,
    pagesRead: 3200,
    isPublic: true,
  },
];

export const seedActivities: Activity[] = [
  {
    id: "act1",
    userId: "u1",
    userName: "Maria Clara",
    type: "created_entry",
    bookId: "jardim",
    createdAt: new Date(Date.now() - 12 * 60000).toISOString(),
    data: {
      bookTitle: "O Jardim das Palavras",
      text: "A memória é o que guardamos quando nada mais resta.",
    },
  },
  {
    id: "act2",
    userId: "u2",
    userName: "Marcos V.",
    type: "finished_reading",
    bookId: "duna",
    createdAt: new Date(Date.now() - 60 * 60000).toISOString(),
    data: {
      bookTitle: "Duna",
      rating: 5,
    },
  },
  {
    id: "act3",
    userId: "u3",
    userName: "Ana Clara",
    type: "started_reading",
    bookId: "farol",
    createdAt: new Date(Date.now() - 300 * 60000).toISOString(),
    data: {
      bookTitle: "A Casa do Farol",
    },
  },
  {
    id: "act4",
    userId: "u4",
    userName: "Lúcia",
    type: "joined_club",
    clubId: "silencioso",
    createdAt: new Date(Date.now() - 180 * 60000).toISOString(),
    data: {
      clubName: "Leitura Silenciosa",
    },
  },
];



export const discoverLists = [];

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