import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import {
  seedBooks,
  seedClubs,
  seedDiscussions,
  seedComments,
  seedEntries,
  seedUserBooks,
  seedActivities,
  seedUsers,
  type Book,
  type Club,
  type Entry,
  type EntryKind,
  type UserBook,
  type BookStatus,
  type Discussion,
  type Comment,
  type Activity,
  type ActivityType,
  type User,
} from "./tg-data";

type Reader = {
  id: string;
  name: string;

  username: string;
  email?: string;
  bio: string;
  streak: number;
  bestStreak: number;
  lastRead: string;
  dailyGoal: number;
  dailyGoalProgress: number;
  followers: number;
  following: number;
  booksRead: number;
  pagesRead: number;
  avatar?: string;
};

type State = {
  hydrated: boolean;
  isAuthenticated: boolean;
  reader: Reader;
  books: Book[];
  userBooks: UserBook[];
  entries: Entry[];
  clubs: Club[];
  discussions: Discussion[];
  comments: Comment[];
  followingIds: string[];
  activities: Activity[];
  users: User[];
  userCategories: string[];
  customGenres: string[];
};


const initialState: State = {
  hydrated: false,
  isAuthenticated: false,
  reader: {
    id: "visitor",
    name: "Visitante",

    username: "@visitante",
    email: "",
    bio: "",
    avatar: "",
    streak: 0,
    bestStreak: 0,
    lastRead: "",
    dailyGoal: 20,
    dailyGoalProgress: 0,
    followers: 0,
    following: 0,
    booksRead: 0,
    pagesRead: 0,
  },
  books: seedBooks,
  userBooks: seedUserBooks,
  entries: seedEntries,
  clubs: seedClubs,
  discussions: seedDiscussions,
  comments: seedComments,
  followingIds: [],
  activities: seedActivities,
  users: seedUsers,
  userCategories: ["Favoritos", "Quero reler", "Fanfics", "2026"],
  customGenres: [],
};



// Follows de demonstração: aplicados apenas à conta demo (u0), nunca a contas novas.
const demoFollowingIds = ["u1", "u2"];

const demoUser: Reader = {
  id: "u0",
  name: "Emilly",

  username: "@emilly.le",
  email: "emilly@exemplo.com",
  bio: "Leio devagar e anoto tudo. Fantasia, mistério e cadernos cheios.",
  avatar: "",
  streak: 8,
  bestStreak: 24,
  lastRead: new Date().toISOString().slice(0, 10),
  dailyGoal: 20,
  dailyGoalProgress: 5,
  followers: 124,
  following: 89,
  booksRead: 12,
  pagesRead: 3450,
};

type TgContextType = State & {
  updateProgress: (bookId: string, page: number) => void;
  setStatus: (bookId: string, status: BookStatus) => void;
  rate: (bookId: string, rating: number) => void;
  addEntry: (
    bookId: string,
    kind: EntryKind,
    text: string,
    page?: number,
    rating?: number,
    images?: string[],
    styles?: Entry["styles"],
    stickers?: string[]
  ) => void;
  updateEntry: (entryId: string, updates: Partial<Entry>) => void;
  deleteEntry: (entryId: string) => void;
  addBook: (book: Omit<Book, "id" | "createdAt" | "addedCount" | "readingCount" | "completedCount">) => string;
  joinClub: (clubId: string) => void;
  leaveClub: (clubId: string) => void;
  addDiscussion: (clubId: string, data: { title: string; text: string; unlockAtPercent: number }) => void;
  updateDiscussion: (clubId: string, discussionId: string, data: { title: string; text: string; unlockAtPercent: number }) => void;
  deleteDiscussion: (clubId: string, discussionId: string) => void;
  addComment: (discussionId: string, text: string) => void;
  updateClub: (clubId: string, data: Partial<Club>) => void;
  removeMember: (clubId: string, userId: string) => void;
  deleteClub: (clubId: string) => void;
  addToLibrary: (bookId: string, status: BookStatus, categories?: string[]) => void;
  followUser: (userId: string) => void;
  unfollowUser: (userId: string) => void;
  isFollowing: (userId: string) => boolean;
  updateReader: (data: Partial<Reader>) => void;

  addCategory: (name: string) => void;
  addGenre: (name: string) => void;
  getBook: (id: string) => Book | undefined;
  getUserBook: (bookId: string) => UserBook | undefined;
  entriesFor: (bookId: string) => Entry[];
  getUser: (userId: string) => User | undefined;
  addActivity: (userId: string, type: ActivityType, bookId?: string, clubId?: string, data?: Activity["data"]) => void;
  addClub: (club: Omit<Club, "id" | "joined" | "members">) => string;
  toggleClub: (clubId: string) => void;
  login: (email: string, pass: string) => Promise<{ success: boolean; error?: string }>;
  signup: (data: { name: string; username: string; email: string; pass: string }) => Promise<{ success: boolean; error?: string }>;
  logout: () => void;
};

// Mantém uma única instância do contexto mesmo se o módulo for avaliado mais de
// uma vez (HMR / chunks separados de rotas), evitando "useTg fora do TgProvider".
const globalScope = globalThis as unknown as {
  __tgContext__?: React.Context<TgContextType | null>;
};
const TgContext =
  globalScope.__tgContext__ ??
  (globalScope.__tgContext__ = createContext<TgContextType | null>(null));
const STORAGE_KEY = "tg-leitura-v2"; // Mudança de versão devido à alteração de estrutura

export function TgProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<State>(initialState);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) setState((s) => ({ ...s, ...(JSON.parse(raw) as State), hydrated: true }));
      else setState((s) => ({ ...s, hydrated: true }));
    } catch {
      setState((s) => ({ ...s, hydrated: true }));
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      /* ignora */
    }
  }, [state]);

  const patchUserBook = useCallback((bookId: string, patch: Partial<UserBook>) => {
    setState((s) => ({
      ...s,
      userBooks: s.userBooks.map((ub) => (ub.bookId === bookId && ub.userId === s.reader.id ? { ...ub, ...patch } : ub)),
    }));
  }, []);

  const value = useMemo<TgContextType>(
    () => ({
      ...state,
      discussions: state.discussions,
      getBook: (id) => state.books.find((b) => b.id === id),
      getUserBook: (bookId) => state.userBooks.find((ub) => ub.bookId === bookId && ub.userId === state.reader.id),
      entriesFor: (bookId) =>
        state.entries
          .filter((e) => e.bookId === bookId && e.userId === state.reader.id)
          .slice()
          .sort((a, b) => (a.date < b.date ? 1 : -1)),
      updateProgress: (bookId, page) => {
        const book = state.books.find((b) => b.id === bookId);
        const userBook = state.userBooks.find((ub) => ub.bookId === bookId && ub.userId === state.reader.id);
        if (!book || !userBook) return;
        
        const clamped = Math.max(0, Math.min(book.pages, Math.round(page)));
        const newStatus = clamped >= book.pages ? "lido" : "lendo";
        const pagesReadToday = Math.max(0, clamped - userBook.currentPage);
        
        const today = new Date().toISOString().slice(0, 10);
        
        setState((s) => {
          const isNewDayOfActivity = s.reader.lastRead !== today;
          
          let newStreak = s.reader.streak;
          if (isNewDayOfActivity) {
            const yesterday = new Date();
            yesterday.setDate(yesterday.getDate() - 1);
            const yesterdayStr = yesterday.toISOString().slice(0, 10);
            
            if (s.reader.lastRead === yesterdayStr) {
              newStreak += 1;
            } else {
              newStreak = 1;
            }
          }

          const currentPercent = Math.round((clamped / book.pages) * 100);

          return {
            ...s,
            reader: {
              ...s.reader,
              lastRead: today,
              streak: newStreak,
              bestStreak: Math.max(s.reader.bestStreak, newStreak),
              dailyGoalProgress: isNewDayOfActivity ? Math.max(0, pagesReadToday) : s.reader.dailyGoalProgress + pagesReadToday,
            },
            userBooks: s.userBooks.map((ub) => 
              ub.bookId === bookId && ub.userId === s.reader.id ? { 
                ...ub, 
                currentPage: clamped, 
                status: newStatus,
                finishedAt: newStatus === "lido" && ub.status !== "lido" ? new Date().toISOString() : ub.finishedAt 
              } : ub
            ),
            clubs: s.clubs.map(c => 
              c.bookId === bookId ? {
                ...c,
                members: c.members.map(m => 
                  m.userId === s.reader.id ? { ...m, percent: currentPercent } : m
                )
              } : c
            )
          };
        });

        // Add activity
        if (newStatus === "lido" && userBook.status !== "lido") {
          value.addActivity(state.reader.id, "finished_reading", bookId, undefined, { bookTitle: book.title });
        } else if (pagesReadToday > 0) {
          // Apenas registra atividade se o progresso for significativo ou o primeiro do dia
          value.addActivity(state.reader.id, "updated_progress", bookId, undefined, { bookTitle: book.title, progress: clamped });
        }
      },
      setStatus: (bookId, status) => {
        const book = state.books.find(b => b.id === bookId);
        const userBook = state.userBooks.find((ub) => ub.bookId === bookId && ub.userId === state.reader.id);
        if (!userBook || !book) return;
        
        const isLido = status === "lido";
        const newPage = isLido ? book.pages : (userBook.currentPage === book.pages ? 0 : userBook.currentPage);
        const currentPercent = Math.round((newPage / book.pages) * 100);

        setState(s => ({
          ...s,
          userBooks: s.userBooks.map((ub) => 
            ub.bookId === bookId && ub.userId === s.reader.id ? { 
              ...ub, 
              status,
              currentPage: newPage,
              startedAt: status === "lendo" && !ub.startedAt ? new Date().toISOString() : ub.startedAt,
              finishedAt: isLido && ub.status !== "lido" ? new Date().toISOString() : ub.finishedAt,
            } : ub
          ),
          clubs: s.clubs.map(c => 
            c.bookId === bookId ? {
              ...c,
              members: c.members.map(m => 
                m.userId === s.reader.id ? { ...m, percent: currentPercent } : m
              )
            } : c
          )
        }));
      },
      rate: (bookId, rating) => {
        patchUserBook(bookId, { rating });
        const book = state.books.find(b => b.id === bookId);
        const readerId = state.reader.id;
        value.addActivity(readerId, "rated_book", bookId, undefined, { bookTitle: book?.title, rating });
      },
      addEntry: (bookId, kind, text, page, rating, images, styles, stickers) => {
        const today = new Date().toISOString().slice(0, 10);
        const userId = state.reader.id;
        setState((s) => {
          const isNewDayOfActivity = s.reader.lastRead !== today;
          
          let newStreak = s.reader.streak;
          if (isNewDayOfActivity) {
            const yesterday = new Date();
            yesterday.setDate(yesterday.getDate() - 1);
            const yesterdayStr = yesterday.toISOString().slice(0, 10);
            
            if (s.reader.lastRead === yesterdayStr) {
              newStreak += 1;
            } else {
              newStreak = 1;
            }
          }

          return {
            ...s,
            reader: {
              ...s.reader,
              lastRead: today,
              streak: newStreak,
              bestStreak: Math.max(s.reader.bestStreak, newStreak),
            },
            entries: [
              {
                id: `e${Date.now()}`,
                bookId,
                userId,
                kind,
                text,
                page,
                rating,
                images: images || [],
                styles: styles || {},
                stickers: stickers || [],
                date: today,
              },
              ...s.entries,
            ],
          };
        });
        const book = state.books.find(b => b.id === bookId);
        value.addActivity(state.reader.id, "created_entry", bookId, undefined, { bookTitle: book?.title, text: kind === 'resenha' ? 'Escreveu uma resenha' : text });
      },
      updateEntry: (entryId, updates) => {
        setState((s) => ({
          ...s,
          entries: s.entries.map((e) => (e.id === entryId ? { ...e, ...updates } : e)),
        }));
      },
      deleteEntry: (entryId) => {
        setState((s) => ({
          ...s,
          entries: s.entries.filter((e) => e.id !== entryId),
        }));
      },
      addBook: (bookData) => {
        const id = `b${Date.now()}`;
        const newBook: Book = {
          ...bookData,
          id,
          createdAt: new Date().toISOString(),
          addedCount: 0,
          readingCount: 0,
          completedCount: 0,
        };
        
        setState((s) => ({ ...s, books: [newBook, ...s.books] }));
        return id;
      },
      addToLibrary: (bookId, status, categories = []) => {
        setState((s) => {
          if (s.userBooks.some(ub => ub.bookId === bookId && ub.userId === s.reader.id)) return s;
          
          const newUserBook: UserBook = {
            bookId,
            status,
            currentPage: 0,
            isFavorite: false,
            personalCategories: categories,
            startedAt: status === "lendo" ? new Date().toISOString() : undefined,
            finishedAt: status === "lido" ? new Date().toISOString() : undefined,
            userId: s.reader.id,
          };
          
          return {
            ...s,
            userBooks: [newUserBook, ...s.userBooks],
            books: s.books.map(b => b.id === bookId ? { ...b, addedCount: b.addedCount + 1 } : b)
          };
        });
        const book = state.books.find(b => b.id === bookId);
        value.addActivity(state.reader.id, status === "lendo" ? "started_reading" : "added_to_library", bookId, undefined, { bookTitle: book?.title });
      },
      toggleClub: (clubId) =>
        setState((s) => ({
          ...s,
          clubs: s.clubs.map((c) => (c.id === clubId ? { ...c, joined: !c.joined } : c)),
        })),
      joinClub: (clubId) => {
        setState((s) => ({
          ...s,
          clubs: s.clubs.map((c) =>
            c.id === clubId
                ? {
                    ...c,
                    joined: true,
                    members: [...c.members, { name: s.reader.name, userId: s.reader.id, percent: 0 }],
                  }
            : c
          ),
        }));
        const club = state.clubs.find(c => c.id === clubId);
        value.addActivity(state.reader.id, "joined_club", undefined, clubId, { clubName: club?.name });
      },
      leaveClub: (clubId) => {
        setState((s) => ({
          ...s,
          clubs: s.clubs.map((c) =>
            c.id === clubId
              ? {
                  ...c,
                  joined: false,
                  members: c.members.filter((m) => m.userId !== s.reader.id),
                }
              : c
          ),
        }));
      },
      addDiscussion: (clubId, data) => {
        const club = state.clubs.find(c => c.id === clubId);
        if (club?.adminId !== state.reader.id) return;

        const id = `d${Date.now()}`;
        setState((s) => ({
          ...s,
          discussions: [
            {
              ...data,
              id,
              clubId,
              userId: s.reader.id,
              authorName: s.reader.name,
              createdAt: new Date().toISOString(),
              commentsCount: 0,
            },
            ...s.discussions,
          ],
        }));
      },
      updateDiscussion: (clubId, discussionId, data) => {
        const club = state.clubs.find(c => c.id === clubId);
        if (club?.adminId !== state.reader.id) return;
        setState(s => ({
          ...s,
          discussions: s.discussions.map(d => d.id === discussionId ? { ...d, ...data } : d)
        }));
      },
      deleteDiscussion: (clubId, discussionId) => {
        const club = state.clubs.find(c => c.id === clubId);
        if (club?.adminId !== state.reader.id) return;
        setState(s => ({
          ...s,
          discussions: s.discussions.filter(d => d.id !== discussionId),
          comments: s.comments.filter(c => c.discussionId !== discussionId)
        }));
      },
      addComment: (discussionId, text) => {
        const id = `c${Date.now()}`;
        setState((s) => ({
          ...s,
          comments: [
            ...s.comments,
            {
              id,
              discussionId,
              userId: s.reader.id,
              authorName: s.reader.name,
              text,
              date: new Date().toISOString(),
            },
          ],
          discussions: s.discussions.map((d) =>
            d.id === discussionId ? { ...d, commentsCount: d.commentsCount + 1 } : d
          ),
        }));
      },
      addClub: (club) => {
        const id = `club-${Date.now()}-${Math.floor(Math.random() * 1000)}`;
        setState((s) => ({
          ...s,
          clubs: [
            {
              ...JSON.parse(JSON.stringify(club)),
              id,
              joined: true,
              adminId: s.reader.id,
              members: [{ name: s.reader.name, userId: s.reader.id, percent: 0 }],
            },
            ...s.clubs,
          ],
        }));
        value.addActivity(state.reader.id, "created_club", undefined, id, { clubName: club.name });
        return id;
      },
      updateClub: (clubId, data) => {
        const club = state.clubs.find(c => c.id === clubId);
        if (club?.adminId !== state.reader.id) return;
        setState(s => ({
          ...s,
          clubs: s.clubs.map(c => c.id === clubId ? { ...c, ...data } : c)
        }));
      },
      removeMember: (clubId, userId) => {
        const club = state.clubs.find(c => c.id === clubId);
        if (club?.adminId !== state.reader.id || userId === club.adminId) return;
        setState(s => ({
          ...s,
          clubs: s.clubs.map(c => c.id === clubId ? { ...c, members: c.members.filter(m => m.userId !== userId) } : c)
        }));
      },
      deleteClub: (clubId) => {
        const club = state.clubs.find(c => c.id === clubId);
        if (club?.adminId !== state.reader.id) return;
        setState(s => ({
          ...s,
          clubs: s.clubs.filter(c => c.id !== clubId),
          discussions: s.discussions.filter(d => d.clubId !== clubId)
        }));
      },
      followUser: (userId: string) => {
        if (userId === state.reader.id) return;
        setState((s) => {
          if (s.followingIds.includes(userId)) return s;
          return {
            ...s,
            followingIds: [...s.followingIds, userId],
            reader: { ...s.reader, following: s.reader.following + 1 }
          };
        });
      },
      unfollowUser: (userId) => {
        setState((s) => ({
          ...s,
          followingIds: s.followingIds.filter((id) => id !== userId),
          reader: { ...s.reader, following: Math.max(0, s.reader.following - 1) }
        }));
      },
      isFollowing: (userId) => state.followingIds.includes(userId),
      updateReader: (data) =>
        setState((s) => ({ ...s, reader: { ...s.reader, ...data } })),

      addCategory: (name) => {
        if (!name.trim()) return;
        setState(s => ({
          ...s,
          userCategories: [...new Set([...s.userCategories, name.trim()])]
        }));
      },
      addGenre: (name) => {
        if (!name.trim()) return;
        setState(s => ({
          ...s,
          customGenres: [...new Set([...s.customGenres, name.trim()])]
        }));
      },
      getUser: (userId) => state.users.find(u => u.id === userId),
      addActivity: (userId, type, bookId, clubId, data) => {
        const user = userId === state.reader.id ? { name: state.reader.name } : state.users.find(u => u.id === userId);
        if (!user) return;
        
        const newActivity: Activity = {
          id: `act${Date.now()}`,
          userId,
          userName: user.name,
          type,
          bookId,
          clubId,
          createdAt: new Date().toISOString(),
          data
        };
        
        setState(s => ({
          ...s,
          activities: [newActivity, ...s.activities]
        }));
      },
      login: async (email, pass) => {
        if (email === "emilly@exemplo.com" && pass === "senha123") {
          setState(s => ({
            ...s,
            isAuthenticated: true,
            reader: demoUser,
            // Preserva follows já criados pela conta demo; semeia apenas na primeira entrada.
            followingIds: s.reader.id === "u0" ? s.followingIds : demoFollowingIds,
          }));
          return { success: true };
        }
        if (email.includes("@")) {
          const name = email.split('@')[0] || "Usuário";
          setState(s => ({
            ...s,
            isAuthenticated: true,
            reader: { ...initialState.reader, id: s.reader.email === email && s.reader.id !== "visitor" ? s.reader.id : `u-${Date.now()}`, email, name },
            // Uma conta diferente não herda follows de outra conta.
            followingIds: s.reader.email === email ? s.followingIds : [],
          }));
          return { success: true };
        }
        return { success: false, error: "Email ou senha incorretos." };
      },
      signup: async (data) => {
        setState(s => ({ 
          ...s, 
          isAuthenticated: true, 
          followingIds: [],
          reader: { 
            ...initialState.reader, 
            id: `u-${Date.now()}`,
            name: data.name, 
            username: data.username.startsWith('@') ? data.username : `@${data.username}`,
            email: data.email 
          } 
        }));
        return { success: true };
      },
      logout: () => {
        localStorage.removeItem(STORAGE_KEY);
        setState(initialState);
        window.location.href = "/auth/login";
      },
    }),
    [state, patchUserBook]
  );

  return <TgContext.Provider value={value}>{children}</TgContext.Provider>;
}

export function useTg() {
  const ctx = useContext(TgContext);
  if (!ctx) throw new Error("useTg deve ser usado dentro de TgProvider");
  return ctx;
}

export type { Club, Reader };
