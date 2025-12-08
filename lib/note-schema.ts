import z from 'zod';
import { MAX_CHARS } from './constants';

export const formSchema = z.object({
  title: z.string().min(2, {
    message: 'Title must be at least 2 characters.',
  }),
  content: z
    .string()
    .min(2, {
      message: 'Title must be at least 2 characters.',
    })
    .max(MAX_CHARS),
});
