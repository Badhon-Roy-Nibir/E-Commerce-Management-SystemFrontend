import { z } from 'zod';
export const cartQuantitySchema = z.number().int('Quantity must be a whole number').min(1, 'Minimum quantity is 1').max(99, 'Maximum quantity is 99');
export type CartQuantity = z.infer<typeof cartQuantitySchema>;
