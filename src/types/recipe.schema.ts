import { z } from 'zod';
import {
    RECIPE_CATEGORIES,
    type Ingredient,
    type ParsedRecipe,
} from './recipe.types.js';

export const ingredientSchema = z.object({
    name: z
        .string()
        .describe('Clean ingredient name in the original language of the recipe'),
    amountMin: z
        .number()
        .nullable()
        .describe('Exact numeric quantity, or the lower bound of a range (e.g. for "3-4", put 3). Never average a range. Null if not specified.'),
    amountMax: z
        .number()
        .nullable()
        .describe('Upper bound of a range ONLY if a range is explicitly written (e.g. for "3-4", put 4). Must be null for single exact quantities.'),
    unit: z
        .string()
        .nullable()
        .describe('Unit of measurement in the recipe language (e.g., cups, grams, tbsp), or null if unitless'),
    notes: z
        .string()
        .optional()
        .describe('Preparation notes in the recipe language (e.g., finely chopped, room temperature)'),
}) satisfies z.ZodType<Ingredient>;

export const recipeSchema = z.object({
    isRecipe: z
        .boolean()
        .describe('True if the input text contains a valid food or drink recipe, false otherwise'),
    author: z
        .string()
        .nullable()
        .describe(
            'Recipe author, creator, or personal source if mentioned (e.g., blogger name, "Mom", "Grandma", "neighbor Rina"), otherwise null'
        ),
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
        .describe(
            '3 to 8 concise search keywords in the recipe language that users might search for even if not written in the text (e.g., dairy/meat/parve, vegan/vegetarian/gluten-free, quick/healthy/high-protein, cooking method like oven/air-fryer/one-pot, or occasion like shabbat/kids). Avoid duplicating the title or individual ingredient names.'
        ),
    ingredients: z
        .array(ingredientSchema)
        .describe('Structured list of ingredients'),
    steps: z
        .array(z.string())
        .describe('Ordered step-by-step preparation instructions in the original language'),
}) satisfies z.ZodType<ParsedRecipe>;