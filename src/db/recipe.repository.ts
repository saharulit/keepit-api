import type { Recipe } from '../types/recipe.types.js';
import { RecipeModel } from './recipe.model.js';

export type CreateRecipeInput = Omit<Recipe, 'createdAt' | 'updatedAt'>;
export type UpdateRecipeInput = Partial<CreateRecipeInput>;

export class RecipeRepository {
    async create(data: CreateRecipeInput) {
        return RecipeModel.create(data);
    }

    async findAll() {
        return RecipeModel.find().sort({ createdAt: -1 });
    }

    async findById(id: string) {
        return RecipeModel.findById(id);
    }

    async update(id: string, data: UpdateRecipeInput) {
        return RecipeModel.findByIdAndUpdate(id, data, { new: true });
    }

    async delete(id: string) {
        return RecipeModel.findByIdAndDelete(id);
    }
}