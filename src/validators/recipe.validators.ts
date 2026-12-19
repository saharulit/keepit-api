import { z } from 'zod';
import {
    RECIPE_CATEGORIES,
    SOURCE_PLATFORMS,
    SOURCE_TYPES,
    type RecipeMetadata,
} from '../types/recipe.types.js';
import { ingredientSchema } from '../types/recipe.schema.js';

const DEFAULT_METADATA: RecipeMetadata = {
    sourceType: 'text',
    platform: 'manual',
    url: null,
    rawInput: null,
    extractedText: null,
};

const recipeMetadataSchema = z.object({
    sourceType: z.enum(SOURCE_TYPES).default('text'),
    platform: z.enum(SOURCE_PLATFORMS).default('manual'),
    url: z.string().trim().nullable().default(null),
    rawInput: z.string().nullable().default(null),
    extractedText: z.string().nullable().default(null),
});

export const listRecipesQuerySchema = z.object({
    q: z.string().trim().min(1).optional(),
    category: z.enum(RECIPE_CATEGORIES).optional(),
    isFavorite: z
        .enum(['true', 'false'])
        .transform((val) => val === 'true')
        .optional(),
});

export const createRecipeBodySchema = z.object({
    title: z.string().trim().min(1, 'title is required'),
    author: z.string().trim().nullable().default(null),
    language: z.string().trim().min(2).max(10).default('he'),
    category: z.enum(RECIPE_CATEGORIES).default('other'),
    tags: z.array(z.string().trim().min(1)).default([]),
    ingredients: z
        .array(ingredientSchema)
        .min(1, 'at least one ingredient is required'),
    steps: z
        .array(z.string().trim().min(1))
        .min(1, 'at least one step is required'),
    metadata: recipeMetadataSchema.default(DEFAULT_METADATA),
    isFavorite: z.boolean().default(false),
    personalNotes: z.string().default(''),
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
