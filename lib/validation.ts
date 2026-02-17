import { z } from 'zod';
import { MAX_AMOUNT, MAX_DESCRIPTION_LENGTH, MAX_CATEGORY_LENGTH, CATEGORIES } from './constants';

export const expenseSchema = z.object({
  amount: z.number().positive().finite().max(MAX_AMOUNT, 'Amount exceeds maximum limit'),
  category: z.string().min(1).max(MAX_CATEGORY_LENGTH).refine(
    (val) => CATEGORIES.includes(val as typeof CATEGORIES[number]),
    'Invalid category'
  ),
  description: z.string().min(1, 'Description is required').max(MAX_DESCRIPTION_LENGTH),
  date: z.string().datetime(),
});

export const expenseQuerySchema = z.object({
  category: z.string().optional(),
  sort: z.enum(['date_desc', 'date_asc']).optional(),
});

export type ExpenseInput = z.infer<typeof expenseSchema>;
export type ExpenseQuery = z.infer<typeof expenseQuerySchema>;
