import { z } from 'zod';
import {
    RECIPE_CATEGORIES,
    SOURCE_PLATFORMS,
} from '../types/recipe.types.js';
import { ingredientSchema } from '../types/recipe.schema.js';

export const listRecipesQuerySchema = z.object({
    q: z.string().trim().min(1).optional(),
    category: z.enum(RECIPE_CATEGORIES).optional(),
    isFavorite: z
        .enum(['true', 'false'])
        .transform((val) => val === 'true')
        .optional(),
});

export const fromTextBodySchema = z.object({
    text: z.string().trim().min(1, 'text is required'),
    platform: z.enum(SOURCE_PLATFORMS).optional(),
    author: z.string().trim().min(1).optional(),
    personalNotes: z.string().optional(),
});

export const updateRecipeBodySchema = z
    .object({
        title: z.string().trim().min(1).optional(),
        author: z.string().trim().nullable().optional(),
        language: z.string().trim().min(2).max(10).optional(),
        category: z.enum(RECIPE_CATEGORIES).optional(),
        tags: z.array(z.string().trim().min(1)).optional(),
        ingredients: z.array(ingredientSchema).optional(),
        steps: z.array(z.string().trim().min(1)).optional(),
        isFavorite: z.boolean().optional(),
        personalNotes: z.string().optional(),
    })
    .refine((data) => Object.keys(data).length > 0, {
        message: 'At least one field must be provided for update',
    });
