export const RECIPE_CATEGORIES = [
    'breakfast',
    'main_dish',
    'baking_and_desserts',
    'soups',
    'salads',
    'asian',
    'other',
] as const;

export type RecipeCategory = (typeof RECIPE_CATEGORIES)[number];

export const SOURCE_TYPES = ['text', 'url', 'image'] as const;
export type SourceType = (typeof SOURCE_TYPES)[number];

export const SOURCE_PLATFORMS = [
    'instagram',
    'tiktok',
    'facebook',
    'blog',
    'manual',
    'other',
] as const;
export type SourcePlatform = (typeof SOURCE_PLATFORMS)[number];

export interface Ingredient {
    name: string;
    amountMin: number | null;
    amountMax: number | null;
    unit: string | null;
    notes?: string;
}

export interface RecipeMetadata {
    sourceType: SourceType;
    platform: SourcePlatform;
    url: string | null;
    rawInput: string | null;
    extractedText: string | null;
}

export interface Recipe {
    title: string;
    author: string | null;
    language: string;
    category: RecipeCategory;
    tags: string[];
    ingredients: Ingredient[];
    steps: string[];
    metadata: RecipeMetadata;
    isFavorite: boolean;
    personalNotes: string;
    createdAt?: Date;
    updatedAt?: Date;
}

export interface ParsedRecipe
    extends Pick<
        Recipe,
        'title' | 'author' | 'language' | 'category' | 'tags' | 'ingredients' | 'steps'
    > {
    isRecipe: boolean;
}

export type RecipeDraft = Omit<
    Recipe,
    'isFavorite' | 'personalNotes' | 'createdAt' | 'updatedAt'
>;