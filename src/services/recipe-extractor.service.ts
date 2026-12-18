import { generateText, Output } from "ai";
import { google } from "@ai-sdk/google";
import { recipeSchema } from "../types/recipe.schema.js";
import type {
    ParsedRecipe,
    SourcePlatform,
    SourceType,
} from "../types/recipe.types.js";

const MODEL = google("gemini-3.5-flash-lite");

export interface ExtractionContext {
    sourceType: SourceType;
    platform: SourcePlatform;
}

const PLATFORM_HINTS: Partial<Record<SourcePlatform, string>> = {
    instagram:
        "The text comes from Instagram. Ignore hashtags, engagement calls-to-action (e.g. follow/like/save), and comments.",
    tiktok:
        "The text comes from TikTok. Ignore hashtags, engagement calls-to-action, and video filler phrases.",
    facebook:
        "The text comes from a Facebook post. Ignore hashtags, group chatter, and engagement calls-to-action.",
    blog:
        "The text comes from a food blog. Ignore long personal backstories, ads, and navigation clutter; focus strictly on the recipe.",
    manual:
        "The text was manually typed or pasted from a personal message. Be forgiving of informal phrasing, abbreviations, or missing headings.",
};

const BASE_SYSTEM_PROMPT = `You are a structured recipe extractor.
Extract the recipe from the user's text strictly matching the output schema.
Rules:
- Keep all extracted text (title, tags, ingredients, units, notes, steps) in the original language of the input—do not translate.
- Never invent ingredients, quantities, or steps that are not present or clearly implied in the input.
- If the input does not contain a valid food or drink recipe, set isRecipe to false and leave lists empty.`;

const buildSystemPrompt = (context?: ExtractionContext): string => {
    if (!context) {
        return BASE_SYSTEM_PROMPT;
    }

    const platformHint = PLATFORM_HINTS[context.platform];
    const contextLines = [
        `Source context: input type is "${context.sourceType}", platform is "${context.platform}".`,
        ...(platformHint ? [platformHint] : []),
    ];

    return `${BASE_SYSTEM_PROMPT}\n${contextLines.join("\n")}`;
};

export const extractRecipeFromText = async (
    plainText: string,
    context?: ExtractionContext
): Promise<ParsedRecipe> => {
    const { output } = await generateText({
        model: MODEL,
        system: buildSystemPrompt(context),
        output: Output.object({
            schema: recipeSchema,
        }),
        prompt: plainText,
    });
    return output;
};

