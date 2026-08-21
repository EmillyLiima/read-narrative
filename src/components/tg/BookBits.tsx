import { Link } from "@tanstack/react-router";
import { Star } from "lucide-react";
import { percent, type Book, type UserBook } from "@/lib/tg-data";
import { cn } from "@/lib/utils";

export function Cover({
  book,
  className,
  eager,
}: {
  book: Book;
  className?: string;
  eager?: boolean;
}) {
  if (!book.cover) {
    return (
      <div
        className={cn(
          "flex aspect-[2/3] items-center justify-center overflow-hidden rounded-md bg-primary px-2 text-center font-display text-[0.7rem] leading-tight text-primary-foreground cover-shadow",
          className,
        )}
      >
        {book.title}
      </div>
    );
  }
  return (
    <img
      src={book.cover}
      alt={`Capa de ${book.title}`}
      loading={eager ? "eager" : "lazy"}
      width={672}
      height={992}
      className={cn("aspect-[2/3] w-full rounded-md object-cover cover-shadow", className)}
    />
  );
}

export function ProgressBar({ 
  value, 
  className,
  onChange 
}: { 
  value: number; 
  className?: string;
  onChange?: (val: number) => void;
}) {
  const handleClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!onChange) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const percentage = Math.round((x / rect.width) * 100);
    onChange(Math.max(0, Math.min(100, percentage)));
  };

  const handleTouch = (e: React.TouchEvent<HTMLDivElement>) => {
    if (!onChange) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const touch = e.touches[0];
    if (!touch) return;
    const x = touch.clientX - rect.left;
    const percentage = Math.round((x / rect.width) * 100);
    onChange(Math.max(0, Math.min(100, percentage)));
  };

  return (
    <div 
      className={cn(
        "h-[6px] w-full overflow-hidden rounded-full bg-primary/20 relative group", 
        onChange && "cursor-pointer h-2",
        className
      )}
      onClick={handleClick}
      onTouchStart={handleTouch}
      onTouchMove={handleTouch}
    >
      <div 
        className="h-full rounded-full bg-primary transition-all duration-300 relative" 
        style={{ width: `${value}%` }} 
      >
        {onChange && (
          <div className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/2 size-3 rounded-full bg-primary border-2 border-paper opacity-0 group-hover:opacity-100 transition-opacity shadow-sm" />
        )}
      </div>
    </div>
  );
}

export function Stars({
  value = 0,
  onChange,
  size = 16,
}: {
  value?: number;
  onChange?: (v: number) => void;
  size?: number;
}) {
  return (
    <div className="flex items-center gap-1">
      {[1, 2, 3, 4, 5].map((n) => (
        <button
          key={n}
          type="button"
          disabled={!onChange}
          onClick={() => onChange?.(n)}
          aria-label={`${n} estrelas`}
          className={cn(onChange && "p-0.5")}
        >
          <Star
            style={{ width: size, height: size }}
            className={cn(
              n <= value ? "fill-ember text-ember" : "text-muted-foreground/50",
              "transition-colors",
            )}
          />
        </button>
      ))}
    </div>
  );
}

export function BookRow({ book, userBook }: { book: Book; userBook?: UserBook }) {
  const p = userBook ? percent(book.pages, userBook.currentPage) : 0;
  return (
    <Link
      to="/obra/$bookId"
      params={{ bookId: book.id }}
      search={{ status: 'details' }}
      className="flex gap-4 rounded-xl px-5 py-3 active:bg-accent/60"
    >
      <Cover book={book} className="w-16 shrink-0" />
      <div className="min-w-0 flex-1 self-center">
        <h3 className="truncate font-display text-base text-foreground">{book.title}</h3>
        <p className="truncate text-xs text-muted-foreground">{book.author}</p>
        <p className="mt-1 text-[0.65rem] tracking-wide text-muted-foreground/80 uppercase">
          {book.kind} · {book.genre}
        </p>
        {userBook?.status === "lendo" && (
          <div className="mt-2 flex items-center gap-2">
            <ProgressBar value={p} className="max-w-32" />
            <span className="text-[0.65rem] text-muted-foreground">{p}%</span>
          </div>
        )}
        {userBook?.status === "lido" && userBook.rating ? (
          <div className="mt-2">
            <Stars value={userBook.rating} size={13} />
          </div>
        ) : null}
      </div>
    </Link>
  );
}
