import type { QueryFilter } from 'mongoose';
import type { Recipe, RecipeCategory } from '../types/recipe.types.js';
import { RecipeModel } from './recipe.model.js';

export type CreateRecipeInput = Omit<Recipe, 'createdAt' | 'updatedAt'>;
export type UpdateRecipeInput = Partial<CreateRecipeInput>;

export interface RecipeFilters {
    q?: string;
    category?: RecipeCategory;
    isFavorite?: boolean;
}

const escapeRegex = (value: string): string =>
    value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

export class RecipeRepository {
    async create(data: CreateRecipeInput) {
        return RecipeModel.create(data);
    }

    async findAll(filters: RecipeFilters = {}) {
        const query: QueryFilter<Recipe> = {};

        if (filters.category !== undefined) {
            query.category = filters.category;
        }

        if (filters.isFavorite !== undefined) {
            query.isFavorite = filters.isFavorite;
        }

        if (filters.q) {
            const regex = new RegExp(escapeRegex(filters.q), 'i');
            query.$or = [
                { title: regex },
                { author: regex },
                { tags: regex },
                { 'ingredients.name': regex },
            ];
        }

        return RecipeModel.find(query).sort({ createdAt: -1 });
    }

    async findById(id: string) {
        return RecipeModel.findById(id);
    }

    async update(id: string, data: UpdateRecipeInput) {
        return RecipeModel.findByIdAndUpdate(id, data, {
            returnDocument: 'after',
            runValidators: true,
        });
    }

    async delete(id: string) {
        return RecipeModel.findByIdAndDelete(id);
    }
}
