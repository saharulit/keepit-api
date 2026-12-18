import type {
    ExtractedSource,
    RecipeSourceStrategy,
    TextSourceInput,
} from './source-strategy.interface.js';

const INVISIBLE_CHARS_REGEX = /[\u200B-\u200F\uFEFF]/g;

const cleanText = (raw: string): string =>
    raw
        .replace(/\r\n?/g, '\n')
        .replace(INVISIBLE_CHARS_REGEX, '')
        .replace(/\n{3,}/g, '\n\n')
        .trim();

export class TextSourceStrategy
    implements RecipeSourceStrategy<TextSourceInput>
{
    readonly type = 'text' as const;

    async extract(input: TextSourceInput): Promise<ExtractedSource> {
        const extractedText = cleanText(input.text);

        return {
            extractedText,
            metadata: {
                sourceType: 'text',
                platform: input.platform ?? 'manual',
                url: null,
                rawInput: input.text,
                extractedText,
            },
        };
    }
}
