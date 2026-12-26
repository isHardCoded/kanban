import { z } from "zod";

export const userSchema = z.object({
  id: z.number().int().positive(),
  name: z.string().min(1).max(100),
  avatarUrl: z.string().nullable(),
});

export type User = z.infer<typeof userSchema>;