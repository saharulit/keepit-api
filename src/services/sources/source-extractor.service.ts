import type { SourceType } from '../../types/recipe.types.js';
import {
    type ExtractedSource,
    type RecipeSourceInput,
    type RecipeSourceStrategy,
    UnsupportedSourceTypeError,
} from './source-strategy.interface.js';
import { TextSourceStrategy } from './text-source.strategy.js';

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type AnySourceStrategy = RecipeSourceStrategy<any>;

export class SourceExtractorService {
    private readonly strategies: Map<SourceType, AnySourceStrategy>;

    constructor(strategies: AnySourceStrategy[] = [new TextSourceStrategy()]) {
        this.strategies = new Map(
            strategies.map((strategy) => [strategy.type, strategy])
        );
    }

    async extract(input: RecipeSourceInput): Promise<ExtractedSource> {
        const strategy = this.strategies.get(input.type);
        if (!strategy) {
            throw new UnsupportedSourceTypeError(input.type);
        }

        return strategy.extract(input);
    }
}
