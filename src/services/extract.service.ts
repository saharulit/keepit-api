import type { RecipeDraft } from '../types/recipe.types.js';
import { AppError } from '../errors/app-error.js';
import { extractRecipeFromText } from './recipe-extractor.service.js';
import { SourceExtractorService } from './sources/source-extractor.service.js';
import type { RecipeSourceInput } from './sources/source-strategy.interface.js';

export class NotARecipeError extends AppError {
    constructor(message = 'The provided content does not contain a valid recipe') {
        super(422, message);
    }
}

export interface ExtractRecipeOptions {
    author?: string;
}

export class ExtractService {
    constructor(
        private readonly sourceExtractor = new SourceExtractorService()
    ) {}

    async extractFromSource(
        input: RecipeSourceInput,
        options: ExtractRecipeOptions = {}
    ): Promise<RecipeDraft> {
        const { extractedText, metadata } =
            await this.sourceExtractor.extract(input);

        const parsed = await extractRecipeFromText(extractedText, {
            sourceType: metadata.sourceType,
            platform: metadata.platform,
        });

        if (!parsed.isRecipe) {
            throw new NotARecipeError();
        }

        const explicitAuthor = options.author?.trim();

        return {
            title: parsed.title,
            author: explicitAuthor || parsed.author,
            language: parsed.language,
            category: parsed.category,
            tags: parsed.tags,
            ingredients: parsed.ingredients,
            steps: parsed.steps,
            metadata,
        };
    }
}
