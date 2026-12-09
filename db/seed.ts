// Datos de prueba para Lektora (historia H10.3). Ejecuta: npm run seed
import pg from 'pg';

const url = process.env.DATABASE_URL;
if (!url) {
  console.error('Falta DATABASE_URL. Copia .env.example a .env.');
  process.exit(1);
}

const TOTAL_BOOKS = 10_000;
const client = new pg.Client({ connectionString: url });
await client.connect();

try {
  await client.query('BEGIN');
  await client.query(
    'TRUNCATE list_books, reading_lists, reviews, reading_progress, books, users RESTART IDENTITY CASCADE',
  );

  // 1. Usuarios de prueba (50 usuarios)
  await client.query(
    `INSERT INTO users (name, email, created_at)
     SELECT 'Lector ' || n,
            'lector' || n || '@lektora.app',
            now() - (n || ' hours')::interval
     FROM generate_series(1, 50) AS n`,
  );

  // 2. 10.000 libros de prueba distribuidos entre géneros, estados y usuarios
  await client.query(
    `INSERT INTO books (user_id, title, author, genre, total_pages, shelf_status, created_at)
     SELECT ((n - 1) % 50) + 1,
            'Libro de prueba #' || n || ': Crónicas de Lectura',
            'Autor ' || (((n - 1) % 250) + 1),
            (ARRAY['Ficción', 'Ciencia Ficción', 'Fantasía', 'Historia', 'Tecnología', 'Filosofía', 'Ensayo', 'Misterio'])[((n - 1) % 8) + 1],
            120 + ((n * 17) % 680),
            (ARRAY['to_read', 'reading', 'read', 'abandoned'])[((n - 1) % 4) + 1],
            now() - (n || ' minutes')::interval
     FROM generate_series(1, $1::int) AS n`,
    [TOTAL_BOOKS],
  );

  // 3. Progreso de lectura para cada libro (10.000 registros coherentes con total_pages y shelf_status)
  await client.query(
    `INSERT INTO reading_progress (book_id, current_page, updated_at)
     SELECT id,
            CASE shelf_status
              WHEN 'to_read' THEN 0
              WHEN 'read' THEN total_pages
              ELSE GREATEST(1, total_pages / 2)
            END,
            created_at + interval '10 minutes'
     FROM books`,
  );

  // 4. Reseñas para los primeros 2.500 libros
  await client.query(
    `INSERT INTO reviews (book_id, user_id, rating, comment, created_at)
     SELECT id,
            user_id,
            ((id - 1) % 5) + 1,
            'Reseña de prueba #' || id || ': Excelente ritmo narrativo y desarrollo de ideas.',
            created_at + interval '1 hour'
     FROM books
     WHERE id <= 2500`,
  );

  // 5. 100 listas personalizadas (2 por usuario)
  await client.query(
    `INSERT INTO reading_lists (user_id, name, description, created_at)
     SELECT ((n - 1) % 50) + 1,
            'Lista temática #' || n,
            'Selección curada de lecturas recomendadas #' || n,
            now() - (n || ' days')::interval
     FROM generate_series(1, 100) AS n`,
  );

  // 6. Relación muchos a muchos: 500 libros asignados a listas (5 por lista)
  await client.query(
    `INSERT INTO list_books (list_id, book_id, position)
     SELECT ((n - 1) / 5) + 1,
            n,
            ((n - 1) % 5) + 1
     FROM generate_series(1, 500) AS n`,
  );

  await client.query('COMMIT');
  console.log(`Listo: ${TOTAL_BOOKS.toLocaleString('es-VE')} libros y datos relacionados insertados.`);
} catch (error) {
  await client.query('ROLLBACK');
  console.error('No se pudieron cargar los datos:', (error as Error).message);
  process.exitCode = 1;
} finally {
  await client.end();
}