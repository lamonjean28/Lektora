import { Router } from 'express';
import { z } from 'zod';
import { BookInput } from './book.model.ts';
import type { BookRepository } from './book.repository.ts';

const IdParam = z.coerce.number().int().positive();

export function createBookRouter(books: BookRepository): Router {
  const router = Router();

  router.get('/', async (req, res) => {
    const search = typeof req.query.q === 'string' ? req.query.q : undefined;
    res.json(await books.list(search));
  });

  router.get('/:id', async (req, res) => {
    const book = await books.findById(IdParam.parse(req.params.id));
    if (!book) {
      res.status(404).json({ error: 'Libro no encontrado' });
      return;
    }
    res.json(book);
  });

  router.post('/', async (req, res) => {
    const input = BookInput.parse(req.body);
    res.status(201).json(await books.create(input));
  });

  router.put('/:id', async (req, res) => {
    const book = await books.update(IdParam.parse(req.params.id), BookInput.parse(req.body));
    if (!book) {
      res.status(404).json({ error: 'Libro no encontrado' });
      return;
    }
    res.json(book);
  });

  router.delete('/:id', async (req, res) => {
    const removed = await books.remove(IdParam.parse(req.params.id));
    res.status(removed ? 204 : 404).end();
  });

  return router;
}