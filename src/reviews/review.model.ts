import { z } from 'zod';

export const ReviewInput = z.object({
  bookId: z.number().int().positive(),
  userId: z.number().int().positive().default(1),
  rating: z.number().int().min(1).max(5),
  comment: z.string().trim().min(1).max(2000),
});

export type ReviewInput = z.infer<typeof ReviewInput>;

export type Review = {
  id: number;
  bookId: number;
  userId: number;
  rating: number;
  comment: string;
  createdAt: string;
};