import { isValidObjectId } from 'mongoose';
import type { ParsedRecipe, RecipeMetadata } from '../types/recipe.types.js';
import { AppError } from '../errors/app-error.js';
import type { RecipeDocument } from '../db/recipe.model.js';
import {
    type RecipeFilters,
    RecipeRepository,
    type UpdateRecipeInput,
} from '../db/recipe.repository.js';
import { extractRecipeFromText } from './recipe-extractor.service.js';
import { SourceExtractorService } from './sources/source-extractor.service.js';
import type { RecipeSourceInput } from './sources/source-strategy.interface.js';

export class NotARecipeError extends AppError {
    constructor(message = 'The provided content does not contain a valid recipe') {
        super(422, message);
    }
}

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

export interface CreateRecipeOptions {
    author?: string;
    personalNotes?: string;
}

export class RecipeService {
    constructor(
        private readonly repository = new RecipeRepository(),
        private readonly sourceExtractor = new SourceExtractorService()
    ) {}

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

    async createFromSource(
        input: RecipeSourceInput,
        options: CreateRecipeOptions = {}
    ): Promise<RecipeDocument> {
        const { extractedText, metadata } =
            await this.sourceExtractor.extract(input);

        const parsed = await extractRecipeFromText(extractedText, {
            sourceType: metadata.sourceType,
            platform: metadata.platform,
        });

        return this.saveParsedRecipe(parsed, metadata, options);
    }

    private assertValidId(id: string): void {
        if (!isValidObjectId(id)) {
            throw new InvalidRecipeIdError(id);
        }
    }

    private async saveParsedRecipe(
        parsed: ParsedRecipe,
        metadata: RecipeMetadata,
        options: CreateRecipeOptions
    ): Promise<RecipeDocument> {
        if (!parsed.isRecipe) {
            throw new NotARecipeError();
        }

        const explicitAuthor = options.author?.trim();

        return this.repository.create({
            title: parsed.title,
            author: explicitAuthor || parsed.author,
            language: parsed.language,
            category: parsed.category,
            tags: parsed.tags,
            ingredients: parsed.ingredients,
            steps: parsed.steps,
            metadata,
            isFavorite: false,
            personalNotes: options.personalNotes ?? '',
        });
    }
}
