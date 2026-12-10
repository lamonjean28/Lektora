import request from 'supertest';
import { afterAll, beforeEach, describe, expect, it } from 'vitest';
import { createApp } from '../../src/app/create-app.ts';
import { createPool } from '../../src/shared/db.ts';

try {
  process.loadEnvFile('.env');
} catch {
  // En CI no hay .env.
}

const pool = createPool(process.env.TEST_DATABASE_URL!);
const app = createApp({ pool });

beforeEach(async () => {
  await pool.query('TRUNCATE books, users RESTART IDENTITY CASCADE');
  await pool.query("INSERT INTO users (name, email) VALUES ('Jean Lamon', 'jean@lektora.app')");
});

afterAll(async () => {
  await pool.end();
});

describe('API /api/books', () => {
  it('crea un libro, lo obtiene por ID y lo devuelve en el listado', async () => {
    const created = await request(app).post('/api/books').send({
      userId: 1,
      title: 'Clean Architecture',
      author: 'Robert C. Martin',
      genre: 'Tecnología',
      totalPages: 432,
      shelfStatus: 'reading',
    });

    expect(created.status).toBe(201);
    expect(created.body).toMatchObject({
      id: 1,
      title: 'Clean Architecture',
      author: 'Robert C. Martin',
      totalPages: 432,
      shelfStatus: 'reading',
    });

    const detail = await request(app).get('/api/books/1');
    expect(detail.status).toBe(200);
    expect(detail.body.title).toBe('Clean Architecture');

    const list = await request(app).get('/api/books');
    expect(list.status).toBe(200);
    expect(list.body).toHaveLength(1);
  });

  it('rechaza datos inválidos con 400', async () => {
    const res = await request(app).post('/api/books').send({
      title: '   ',
      author: 'Autor',
      genre: 'Ficción',
      totalPages: -10,
    });
    expect(res.status).toBe(400);
    expect(res.body.error).toBe('Datos no válidos');
  });

  it('edita un libro existente', async () => {
    await request(app).post('/api/books').send({
      userId: 1,
      title: 'Dune',
      author: 'Frank Herbert',
      genre: 'Ciencia Ficción',
      totalPages: 688,
      shelfStatus: 'to_read',
    });

    const updated = await request(app).put('/api/books/1').send({
      userId: 1,
      title: 'Dune (Edición Revisada)',
      author: 'Frank Herbert',
      genre: 'Ciencia Ficción',
      totalPages: 700,
      shelfStatus: 'read',
    });

    expect(updated.status).toBe(200);
    expect(updated.body).toMatchObject({
      title: 'Dune (Edición Revisada)',
      totalPages: 700,
      shelfStatus: 'read',
    });
  });

  it('elimina un libro y luego responde 404', async () => {
    await request(app).post('/api/books').send({
      userId: 1,
      title: 'Libro Temporal',
      author: 'Autor Prueba',
      genre: 'Ensayo',
      totalPages: 150,
    });

    expect((await request(app).delete('/api/books/1')).status).toBe(204);
    expect((await request(app).get('/api/books/1')).status).toBe(404);
  });

  it('previene inyección SQL mediante consultas parametrizadas', async () => {
    const malicious = "1984'); DROP TABLE books; --";
    const res = await request(app).post('/api/books').send({
      userId: 1,
      title: malicious,
      author: 'George Orwell',
      genre: 'Ficción',
      totalPages: 328,
    });

    expect(res.status).toBe(201);
    expect(res.body.title).toBe(malicious);
    expect((await request(app).get('/api/books')).body).toHaveLength(1);
  });
});