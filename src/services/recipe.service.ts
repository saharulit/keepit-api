import { isValidObjectId } from 'mongoose';
import { AppError } from '../errors/app-error.js';
import type { RecipeDocument } from '../db/recipe.model.js';
import {
    type CreateRecipeInput,
    type RecipeFilters,
    RecipeRepository,
    type UpdateRecipeInput,
} from '../db/recipe.repository.js';

export class InvalidRecipeIdError extends AppError {
    constructor(id: string) {
        super(400, `Invalid recipe id: "${id}"`);
    }
}

export class RecipeNotFoundError extends AppError {
    constructor(id: string) {
        super(404, `Recipe "${id}" not found`);
    }
}

export class RecipeService {
    constructor(private readonly repository = new RecipeRepository()) {}

    async getAll(filters: RecipeFilters = {}): Promise<RecipeDocument[]> {
        return this.repository.findAll(filters);
    }

    async getById(id: string): Promise<RecipeDocument> {
        this.assertValidId(id);

        const recipe = await this.repository.findById(id);
        if (!recipe) {
            throw new RecipeNotFoundError(id);
        }
        return recipe;
    }

    async create(data: CreateRecipeInput): Promise<RecipeDocument> {
        return this.repository.create(data);
    }

    async update(id: string, data: UpdateRecipeInput): Promise<RecipeDocument> {
        this.assertValidId(id);

        const updated = await this.repository.update(id, data);
        if (!updated) {
            throw new RecipeNotFoundError(id);
        }
        return updated;
    }

    async delete(id: string): Promise<void> {
        this.assertValidId(id);

        const deleted = await this.repository.delete(id);
        if (!deleted) {
            throw new RecipeNotFoundError(id);
        }
    }

    private assertValidId(id: string): void {
        if (!isValidObjectId(id)) {
            throw new InvalidRecipeIdError(id);
        }
    }
}
