import { z } from 'zod';

export const ProgressInput = z.object({
  currentPage: z.number().int().min(0),
});

export type ProgressInput = z.infer<typeof ProgressInput>;

export type ReadingProgress = {
  id: number;
  bookId: number;
  currentPage: number;
  percentage: number;
  updatedAt: string;
};