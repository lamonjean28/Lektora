import { z } from 'zod';

export const ReadingListInput = z.object({
  userId: z.number().int().positive().default(1),
  name: z.string().trim().min(1).max(120),
  description: z.string().trim().max(500).default(''),
});

export type ReadingListInput = z.infer<typeof ReadingListInput>;

export type ReadingList = {
  id: number;
  userId: number;
  name: string;
  description: string;
  createdAt: string;
};