-- ==========================================
-- 1. CRIAÇÃO DE TIPOS (ENUMS)
-- ==========================================
CREATE TYPE work_kind AS ENUM ('Livro', 'Mangá', 'HQ', 'Fanfic', 'Webnovel');
CREATE TYPE book_status AS ENUM ('lendo', 'quero-ler', 'lido');
CREATE TYPE entry_kind AS ENUM ('nota', 'citacao', 'memoria', 'resenha', 'foto');
CREATE TYPE activity_type AS ENUM (
  'started_reading', 'updated_progress', 'finished_reading', 
  'rated_book', 'added_to_library', 'created_entry', 
  'joined_club', 'created_club'
);

-- ==========================================
-- 2. TABELAS PRINCIPAIS (SEM DEPENDÊNCIAS)
-- ==========================================

-- Tabela de Usuários
CREATE TABLE users (
    id VARCHAR(255) PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    username VARCHAR(100) UNIQUE NOT NULL,
    avatar VARCHAR(255),
    bio TEXT,
    -- Contadores podem ser calculados dinamicamente via queries/views, 
    -- mas se quiser mantê-los cacheados na tabela para performance:
    followers_count INT DEFAULT 0,
    following_count INT DEFAULT 0,
    books_read INT DEFAULT 0,
    pages_read INT DEFAULT 0,
    is_public BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Tabela de Obras (Livros, Mangás, etc)
CREATE TABLE books (
    id VARCHAR(255) PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    author VARCHAR(255) NOT NULL,
    kind work_kind NOT NULL,
    genre VARCHAR(100) NOT NULL,
    pages INT NOT NULL DEFAULT 0,
    cover VARCHAR(255),
    readers INT DEFAULT 0,
    synopsis TEXT,
    created_by VARCHAR(255) REFERENCES users(id) ON DELETE SET NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    global_rating DECIMAL(3,2),
    added_count INT DEFAULT 0,
    reading_count INT DEFAULT 0,
    completed_count INT DEFAULT 0
);

-- ==========================================
-- 3. TABELAS DE RELACIONAMENTO
-- ==========================================

-- Sistema de Seguidores (Muitos para Muitos entre Usuários)
CREATE TABLE user_follows (
    follower_id VARCHAR(255) REFERENCES users(id) ON DELETE CASCADE,
    following_id VARCHAR(255) REFERENCES users(id) ON DELETE CASCADE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (follower_id, following_id)
);

-- Biblioteca do Usuário (Relação Usuário <> Livro)
CREATE TABLE user_books (
    user_id VARCHAR(255) REFERENCES users(id) ON DELETE CASCADE,
    book_id VARCHAR(255) REFERENCES books(id) ON DELETE CASCADE,
    status book_status NOT NULL,
    current_page INT DEFAULT 0,
    started_at TIMESTAMP,
    finished_at TIMESTAMP,
    rating INT CHECK (rating >= 1 AND rating <= 5),
    is_favorite BOOLEAN DEFAULT FALSE,
    personal_categories TEXT[] DEFAULT '{}', -- Array nativo do PostgreSQL
    PRIMARY KEY (user_id, book_id)
);

-- Caderno / Registros (Notas, Citações, Memórias, Resenhas)
CREATE TABLE entries (
    id VARCHAR(255) PRIMARY KEY,
    book_id VARCHAR(255) REFERENCES books(id) ON DELETE CASCADE,
    user_id VARCHAR(255) REFERENCES users(id) ON DELETE CASCADE,
    kind entry_kind NOT NULL,
    date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    text TEXT NOT NULL,
    page INT,
    rating INT CHECK (rating >= 1 AND rating <= 5),
    images TEXT[] DEFAULT '{}',
    stickers TEXT[] DEFAULT '{}',
    styles JSONB DEFAULT '{}'::jsonb, -- Armazena { bold: true, italic: false... }
    is_public BOOLEAN DEFAULT TRUE
);

-- Clubes de Leitura
CREATE TABLE clubs (
    id VARCHAR(255) PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    theme VARCHAR(150) NOT NULL,
    description TEXT NOT NULL,
    rules TEXT,
    book_id VARCHAR(255) REFERENCES books(id) ON DELETE SET NULL,
    next_book_id VARCHAR(255) REFERENCES books(id) ON DELETE SET NULL,
    admin_id VARCHAR(255) REFERENCES users(id) ON DELETE CASCADE,
    frequency VARCHAR(100) NOT NULL,
    is_public BOOLEAN DEFAULT TRUE,
    meta JSONB DEFAULT '{}'::jsonb, -- Armazena { goal, startDate, memberLimit, cover }
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Membros do Clube (Normalização do array `members`)
CREATE TABLE club_members (
    club_id VARCHAR(255) REFERENCES clubs(id) ON DELETE CASCADE,
    user_id VARCHAR(255) REFERENCES users(id) ON DELETE CASCADE,
    percent INT DEFAULT 0,
    joined_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (club_id, user_id)
);

-- Discussões dos Clubes
CREATE TABLE discussions (
    id VARCHAR(255) PRIMARY KEY,
    club_id VARCHAR(255) REFERENCES clubs(id) ON DELETE CASCADE,
    user_id VARCHAR(255) REFERENCES users(id) ON DELETE CASCADE,
    title VARCHAR(255) NOT NULL,
    text TEXT NOT NULL,
    unlock_at_percent INT DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    comments_count INT DEFAULT 0
);

-- Comentários das Discussões
CREATE TABLE comments (
    id VARCHAR(255) PRIMARY KEY,
    discussion_id VARCHAR(255) REFERENCES discussions(id) ON DELETE CASCADE,
    user_id VARCHAR(255) REFERENCES users(id) ON DELETE CASCADE,
    text TEXT NOT NULL,
    date TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Feed de Atividades Sociais
CREATE TABLE activities (
    id VARCHAR(255) PRIMARY KEY,
    user_id VARCHAR(255) REFERENCES users(id) ON DELETE CASCADE,
    type activity_type NOT NULL,
    book_id VARCHAR(255) REFERENCES books(id) ON DELETE CASCADE,
    club_id VARCHAR(255) REFERENCES clubs(id) ON DELETE CASCADE,
    entry_id VARCHAR(255) REFERENCES entries(id) ON DELETE CASCADE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    data JSONB DEFAULT '{}'::jsonb -- Armazena { progress, rating, text, bookTitle... }
);

-- ==========================================
-- 4. ÍNDICES PARA PERFORMANCE
-- ==========================================
-- Ajudam a acelerar as consultas nas chaves estrangeiras e ordenações por data
CREATE INDEX idx_user_books_user_id ON user_books(user_id);
CREATE INDEX idx_user_books_status ON user_books(status);
CREATE INDEX idx_entries_book_id ON entries(book_id);
CREATE INDEX idx_entries_user_id ON entries(user_id);
CREATE INDEX idx_activities_user_id ON activities(user_id);
CREATE INDEX idx_activities_created_at ON activities(created_at DESC);
CREATE INDEX idx_club_members_club_id ON club_members(club_id);
CREATE INDEX idx_comments_discussion_id ON comments(discussion_id);