import type {
    RecipeMetadata,
    SourcePlatform,
    SourceType,
} from '../../types/recipe.types.js';
import { AppError } from '../../errors/app-error.js';

export interface TextSourceInput {
    type: 'text';
    text: string;
    platform?: SourcePlatform;
}

export interface UrlSourceInput {
    type: 'url';
    url: string;
}

export interface ImageSourceInput {
    type: 'image';
    buffer: Buffer;
    mimeType: string;
    platform?: SourcePlatform;
}

export type RecipeSourceInput =
    | TextSourceInput
    | UrlSourceInput
    | ImageSourceInput;

export interface ExtractedSource {
    extractedText: string;
    metadata: RecipeMetadata;
}

export interface RecipeSourceStrategy<
    T extends RecipeSourceInput = RecipeSourceInput,
> {
    readonly type: T['type'];
    extract(input: T): Promise<ExtractedSource>;
}

export class UnsupportedSourceTypeError extends AppError {
    constructor(sourceType: SourceType) {
        super(501, `Source type "${sourceType}" is not supported yet`);
    }
}
