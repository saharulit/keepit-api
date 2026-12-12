import { z } from 'zod';

export const RECIPE_CATEGORIES = [
    'breakfast',
    'main_dish',
    'baking_and_desserts',
    'soups',
    'salads',
    'asian',
    'other',
] as const;

export const ingredientSchema = z.object({
    name: z
        .string()
        .describe('Clean ingredient name in the original language of the recipe'),
    amount: z
        .number()
        .nullable()
        .describe('Numeric quantity, or null if not specified (e.g., "to taste")'),
    unit: z
        .string()
        .nullable()
        .describe('Unit of measurement in the recipe language (e.g., cups, grams, tbsp), or null if unitless'),
    notes: z
        .string()
        .optional()
        .describe('Preparation notes in the recipe language (e.g., finely chopped, room temperature)'),
});

export const recipeSchema = z.object({
    isRecipe: z
        .boolean()
        .describe('True if the input text contains a valid food or drink recipe, false otherwise'),
    author: z
        .string()
        .nullable()
        .describe('Recipe author, blogger, or creator name if mentioned, otherwise null'),
    language: z
        .string()
        .describe('ISO 639-1 two-letter language code of the original recipe text (e.g., "he" for Hebrew, "en" for English)'),
    title: z
        .string()
        .describe('Recipe title in its original language. Generate a short fitting title if missing'),
    category: z
        .enum(RECIPE_CATEGORIES)
        .describe('The single best-fitting primary category for the recipe'),
    tags: z
        .array(z.string())
        .describe('Relevant descriptive tags in the recipe language (e.g., dairy, high-protein, quick)'),
    ingredients: z
        .array(ingredientSchema)
        .describe('Structured list of ingredients'),
    steps: z
        .array(z.string())
        .describe('Ordered step-by-step preparation instructions in the original language'),
});

export type Ingredient = z.infer<typeof ingredientSchema>;
export type ParsedRecipe = z.infer<typeof recipeSchema>;