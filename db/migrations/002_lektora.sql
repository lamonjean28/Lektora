-- Migración 002 · Esquema relacional de Lektora (H10.2)

CREATE TABLE users (
  id          integer     GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  name        text        NOT NULL CHECK (char_length(trim(name)) BETWEEN 1 AND 100),
  email       text        NOT NULL UNIQUE CHECK (position('@' IN email) > 1),
  created_at  timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE books (
  id           integer     GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  user_id      integer     NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  title        text        NOT NULL CHECK (char_length(trim(title)) BETWEEN 1 AND 200),
  author       text        NOT NULL CHECK (char_length(trim(author)) BETWEEN 1 AND 150),
  genre        text        NOT NULL CHECK (char_length(trim(genre)) BETWEEN 1 AND 80),
  total_pages  integer     NOT NULL CHECK (total_pages > 0 AND total_pages <= 20000),
  shelf_status text        NOT NULL DEFAULT 'to_read' CHECK (shelf_status IN ('to_read', 'reading', 'read', 'abandoned')),
  created_at   timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE reading_progress (
  id           integer     GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  book_id      integer     NOT NULL UNIQUE REFERENCES books(id) ON DELETE CASCADE,
  current_page integer     NOT NULL DEFAULT 0 CHECK (current_page >= 0),
  updated_at   timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE reviews (
  id          integer     GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  book_id     integer     NOT NULL REFERENCES books(id) ON DELETE CASCADE,
  user_id     integer     NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  rating      integer     NOT NULL CHECK (rating BETWEEN 1 AND 5),
  comment     text        NOT NULL CHECK (char_length(trim(comment)) BETWEEN 1 AND 2000),
  created_at  timestamptz NOT NULL DEFAULT now(),
  UNIQUE (book_id, user_id)
);

CREATE TABLE reading_lists (
  id          integer     GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  user_id     integer     NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  name        text        NOT NULL CHECK (char_length(trim(name)) BETWEEN 1 AND 120),
  description text        NOT NULL DEFAULT '',
  created_at  timestamptz NOT NULL DEFAULT now(),
  UNIQUE (user_id, name)
);

CREATE TABLE list_books (
  id          integer     GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  list_id     integer     NOT NULL REFERENCES reading_lists(id) ON DELETE CASCADE,
  book_id     integer     NOT NULL REFERENCES books(id) ON DELETE CASCADE,
  position    integer     NOT NULL DEFAULT 1 CHECK (position >= 1),
  UNIQUE (list_id, book_id)
);

CREATE INDEX idx_books_user_status ON books(user_id, shelf_status);
CREATE INDEX idx_books_title ON books(title);
CREATE INDEX idx_reviews_book ON reviews(book_id);
CREATE INDEX idx_list_books_list ON list_books(list_id);
