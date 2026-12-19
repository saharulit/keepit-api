import { z } from 'zod';
import { SOURCE_PLATFORMS } from '../types/recipe.types.js';

export const extractFromTextBodySchema = z.object({
    text: z.string().trim().min(1, 'text is required'),
    platform: z.enum(SOURCE_PLATFORMS).optional(),
    author: z.string().trim().min(1).optional(),
});
