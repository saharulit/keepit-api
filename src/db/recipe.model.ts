import { Schema, model, type HydratedDocument } from 'mongoose';
import {
    RECIPE_CATEGORIES,
    SOURCE_TYPES,
    SOURCE_PLATFORMS,
    type Ingredient,
    type Recipe,
    type RecipeMetadata,
} from '../types/recipe.types.js';

export type RecipeDocument = HydratedDocument<Recipe>;

const ingredientSubSchema = new Schema<Ingredient>(
    {
        name: { type: String, required: true, trim: true },
        amountMin: { type: Number, default: null },
        amountMax: { type: Number, default: null },
        unit: { type: String, default: null, trim: true },
        notes: { type: String, trim: true },
    },
    { _id: false }
);

const metadataSubSchema = new Schema<RecipeMetadata>(
    {
        sourceType: { type: String, enum: SOURCE_TYPES, required: true },
        platform: { type: String, enum: SOURCE_PLATFORMS, default: 'other' },
        url: { type: String, default: null, trim: true },
        rawInput: { type: String, default: null },
        extractedText: { type: String, default: null },
    },
    { _id: false }
);

const recipeSchema = new Schema<Recipe>(
    {
        title: { type: String, required: true, trim: true },
        author: { type: String, default: null, trim: true },
        language: { type: String, required: true, trim: true },
        category: { type: String, enum: RECIPE_CATEGORIES, required: true },
        tags: { type: [String], default: [] },
        ingredients: { type: [ingredientSubSchema], required: true },
        steps: { type: [String], required: true },
        metadata: { type: metadataSubSchema, required: true },
        isFavorite: { type: Boolean, default: false },
        personalNotes: { type: String, default: '' },
    },
    {
        timestamps: true,
    }
);

recipeSchema.index(
    { title: 'text', tags: 'text', 'ingredients.name': 'text' },
    { default_language: 'none', language_override: 'dummy' }
);

export const RecipeModel = model<Recipe>('Recipe', recipeSchema);