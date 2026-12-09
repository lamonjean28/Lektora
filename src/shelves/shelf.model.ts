import { z } from 'zod';
import { ShelfStatusSchema, type ShelfStatus } from '../books/book.model.ts';

export const ShelfUpdateInput = z.object({
  shelfStatus: ShelfStatusSchema,
});

export type ShelfUpdateInput = z.infer<typeof ShelfUpdateInput>;

export type ShelfSummary = {
  status: ShelfStatus;
  count: number;
};