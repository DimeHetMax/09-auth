import { z } from 'zod';

// Единый источник правды для всего проекта
export const AuthSchema = z.object({
  email: z.email(),
  password: z.string().min(8, 'Should be longer than 8 caracters'),
});

// Экспортируем готовый тип для обеих частей приложения
export type RegisterInput = z.infer<typeof AuthSchema>;