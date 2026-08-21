import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import {
  seedBooks,
  seedClubs,
  seedDiscussions,
  seedEntries,
  type Book,
  type Club,
  type Entry,
  type EntryKind,
} from "./tg-data";

type Reader = {
  name: string;
  username: string;
  email?: string;
  bio: string;
  streak: number;
  lastRead: string;
  dailyGoal: number;
  followers: number;
  following: number;
  booksRead: number;
  pagesRead: number;
};


type State = {
  reader: Reader;
  books: Book[];
  entries: Entry[];
  clubs: Club[];
  followingIds: string[];
};

const initialState: State = {
  reader: {
    name: "Emilly",
    username: "@emilly.le",
    email: "emilly@exemplo.com",
    bio: "Leio devagar e anoto tudo. Fantasia, mistério e cadernos cheios.",
    streak: 8,
    lastRead: "hoje",
    dailyGoal: 20,
    followers: 124,
    following: 89,
    booksRead: 12,
    pagesRead: 3450,
  },
  books: seedBooks,
  entries: seedEntries,
  clubs: seedClubs,
  followingIds: ["u1", "u2"],
};

type Ctx = State & {
  discussions: typeof seedDiscussions;
  getBook: (id: string) => Book | undefined;
  entriesFor: (bookId: string) => Entry[];
  updateProgress: (bookId: string, page: number) => void;
  setStatus: (bookId: string, status: Book["status"]) => void;
  rate: (bookId: string, rating: number) => void;
  updateReader: (data: Partial<Reader>) => void;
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
  addClub: (club: Omit<Club, "id" | "joined" | "members">) => string;
  followUser: (userId: string) => void;
  unfollowUser: (userId: string) => void;
  addBook: (book: Omit<Book, "id" | "currentPage">) => string;
  toggleClub: (clubId: string) => void;
};

const TgContext = createContext<Ctx | null>(null);
const STORAGE_KEY = "tg-leitura-v1";

export function TgProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<State>(initialState);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) setState((s) => ({ ...s, ...(JSON.parse(raw) as State) }));
    } catch {
      /* ignora */
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      /* ignora */
    }
  }, [state]);

  const patchBook = useCallback((bookId: string, patch: Partial<Book>) => {
    setState((s) => ({
      ...s,
      books: s.books.map((b) => (b.id === bookId ? { ...b, ...patch } : b)),
    }));
  }, []);

  const value = useMemo<Ctx>(
    () => ({
      ...state,
      discussions: seedDiscussions,
      getBook: (id) => state.books.find((b) => b.id === id),
      entriesFor: (bookId) =>
        state.entries
          .filter((e) => e.bookId === bookId)
          .slice()
          .sort((a, b) => (a.date < b.date ? 1 : -1)),
      updateProgress: (bookId, page) => {
        const book = state.books.find((b) => b.id === bookId);
        if (!book) return;
        const clamped = Math.max(0, Math.min(book.pages, Math.round(page)));
        patchBook(bookId, {
          currentPage: clamped,
          status: clamped >= book.pages ? "lido" : "lendo",
        });
      },
      setStatus: (bookId, status) => patchBook(bookId, { status }),
      rate: (bookId, rating) => patchBook(bookId, { rating }),
      addEntry: (bookId, kind, text, page, rating, images, styles, stickers) => {
        const today = new Date().toISOString().slice(0, 10);
        setState((s) => {
          const isNewDay = s.reader.lastRead !== today;
          return {
            ...s,
            reader: {
              ...s.reader,
              lastRead: today,
              streak: isNewDay ? s.reader.streak + 1 : s.reader.streak,
            },
            entries: [
              {
                id: `e${Date.now()}`,
                bookId,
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
      addBook: (book) => {
        const id = `b${Date.now()}`;
        setState((s) => ({ ...s, books: [{ ...book, id, currentPage: 0 }, ...s.books] }));
        return id;
      },
      toggleClub: (clubId) =>
        setState((s) => ({
          ...s,
          clubs: s.clubs.map((c) => (c.id === clubId ? { ...c, joined: !c.joined } : c)),
        })),
      addClub: (club) => {
        const id = `c${Date.now()}`;
        setState((s) => ({
          ...s,
          clubs: [
            {
              ...club,
              id,
              joined: true,
              members: [{ name: s.reader.name, percent: 0 }],
            },
            ...s.clubs,
          ],
        }));
        return id;
      },
      followUser: (userId) =>
        setState((s) => ({
          ...s,
          followingIds: [...s.followingIds, userId],
          reader: { ...s.reader, following: s.reader.following + 1 },
        })),
      unfollowUser: (userId) =>
        setState((s) => ({
          ...s,
          followingIds: s.followingIds.filter((id) => id !== userId),
          reader: { ...s.reader, following: Math.max(0, s.reader.following - 1) },
        })),
      updateReader: (data) =>
        setState((s) => ({
          ...s,
          reader: { ...s.reader, ...data },
        })),
    }),
    [state, patchBook]
  );

  return <TgContext.Provider value={value}>{children}</TgContext.Provider>;
}

export function useTg() {
  const ctx = useContext(TgContext);
  if (!ctx) throw new Error("useTg deve ser usado dentro de TgProvider");
  return ctx;
}

export type { Club, Reader };
