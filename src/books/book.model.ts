import { z } from 'zod';

export const ShelfStatusSchema = z.enum(['to_read', 'reading', 'read', 'abandoned']);
export type ShelfStatus = z.infer<typeof ShelfStatusSchema>;

export const BookInput = z.object({
  userId: z.number().int().positive().default(1),
  title: z.string().trim().min(1, 'El título es obligatorio').max(200),
  author: z.string().trim().min(1, 'El autor es obligatorio').max(150),
  genre: z.string().trim().min(1, 'El género es obligatorio').max(80),
  totalPages: z.number().int().positive().max(20000),
  shelfStatus: ShelfStatusSchema.default('to_read'),
});

export type BookInput = z.infer<typeof BookInput>;

export type Book = {
  id: number;
  userId: number;
  title: string;
  author: string;
  genre: string;
  totalPages: number;
  shelfStatus: ShelfStatus;
  createdAt: string;
};