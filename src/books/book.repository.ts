import type { Pool } from '../shared/db.ts';
import type { Book, BookInput, ShelfStatus } from './book.model.ts';

type BookRow = {
  id: number;
  user_id: number;
  title: string;
  author: string;
  genre: string;
  total_pages: number;
  shelf_status: ShelfStatus;
  created_at: Date;
};

const COLUMNS = 'id, user_id, title, author, genre, total_pages, shelf_status, created_at';

function toBook(row: BookRow): Book {
  return {
    id: row.id,
    userId: row.user_id,
    title: row.title,
    author: row.author,
    genre: row.genre,
    totalPages: row.total_pages,
    shelfStatus: row.shelf_status,
    createdAt: row.created_at.toISOString(),
  };
}

export function createBookRepository(pool: Pool) {
  return {
    async list(search?: string): Promise<Book[]> {
      if (search && search.trim().length > 0) {
        const pattern = `%${search.trim()}%`;
        const { rows } = await pool.query<BookRow>(
          `SELECT ${COLUMNS} FROM books WHERE title ILIKE $1 OR author ILIKE $1 ORDER BY created_at DESC, id DESC LIMIT 100`,
          [pattern],
        );
        return rows.map(toBook);
      }
      const { rows } = await pool.query<BookRow>(
        `SELECT ${COLUMNS} FROM books ORDER BY created_at DESC, id DESC LIMIT 100`,
      );
      return rows.map(toBook);
    },

    async findById(id: number): Promise<Book | null> {
      const { rows } = await pool.query<BookRow>(`SELECT ${COLUMNS} FROM books WHERE id = $1`, [id]);
      const row = rows[0];
      return row ? toBook(row) : null;
    },

    async create(input: BookInput): Promise<Book> {
      const { rows } = await pool.query<BookRow>(
        `INSERT INTO books (user_id, title, author, genre, total_pages, shelf_status)
         VALUES ($1, $2, $3, $4, $5, $6)
         RETURNING ${COLUMNS}`,
        [input.userId, input.title, input.author, input.genre, input.totalPages, input.shelfStatus],
      );
      return toBook(rows[0]!);
    },

    async update(id: number, input: BookInput): Promise<Book | null> {
      const { rows } = await pool.query<BookRow>(
        `UPDATE books
         SET user_id = $2, title = $3, author = $4, genre = $5, total_pages = $6, shelf_status = $7
         WHERE id = $1
         RETURNING ${COLUMNS}`,
        [id, input.userId, input.title, input.author, input.genre, input.totalPages, input.shelfStatus],
      );
      const row = rows[0];
      return row ? toBook(row) : null;
    },

    async remove(id: number): Promise<boolean> {
      const result = await pool.query('DELETE FROM books WHERE id = $1', [id]);
      return (result.rowCount ?? 0) > 0;
    },
  };
}

export type BookRepository = ReturnType<typeof createBookRepository>;