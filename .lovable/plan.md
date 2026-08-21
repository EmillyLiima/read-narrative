# Trilha de Leitura — Prompt 3: Descobrir

Transformar a área de "Descobrir" em uma experiência real de exploração literária, alimentada pelo banco de obras e integrada com o estado do usuário.

## User Review Required

> [!IMPORTANT]
> A implementação focará na funcionalidade mobile-first e na persistência via `localStorage` (Store atual).

## Proposed Changes

### 1. Data & Store Enhancement (`src/lib/tg-store.tsx`)
- Implement search logic within the store or via a specialized hook.
- Ensure `customGenres` and `userCategories` are accessible for filtering.
- Add utility to calculate "Popularity" (addedCount, readingCount) and "Average Rating" from user data.

### 2. Discover Overhaul (`src/routes/descobrir.tsx`)
- **Top Bar**: Search input + Filter button (triggering a bottom drawer/modal).
- **Sections**:
    - **Populares**: Sorted by `addedCount`.
    - **Mais lidos agora**: Sorted by `readingCount`.
    - **Novas na comunidade**: Sorted by `createdAt`.
    - **Para você**: Basic recommendation engine based on user's most frequent genres.
- **Horizontal Carousels**: Native smooth scrolling with partial item visibility.
- **Real Search**: Real-time filtering by title, author, or genre.

### 3. Filters System
- **Genre Filter**: Dynamic list combining default genres + user-created custom genres.
- **Status Filter**: Filter by "Quero ler", "Lendo", "Lido".
- **Combined Filtering**: Ability to mix genres and status.

### 4. Work Cards & Integration
- Display covers, titles, and relevant stats (e.g., "12 leitores").
- Show current user status directly on the card if already in library.
- Integration with `UserBook` to allow adding directly from Discover.

## Technical Details

- **Navigation**: Uses `status: 'details'` for all transitions to `obra.$bookId`.
- **Performance**: Search and filtering performed locally on the `books` array.
- **Visuals**: Maintains the Sage Green & Creme palette with standard components (`Cover`, `BookRow`).
