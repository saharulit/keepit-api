import { generateText, Output } from "ai";
import { google } from "@ai-sdk/google";
import { recipeSchema } from "../types/recipe.schema.js";
import type { ParsedRecipe } from "../types/recipe.types.js";

const MODEL = google("gemini-3.5-flash-lite");

const SYSTEM_PROMPT = `You are a structured recipe extractor.
Extract the recipe from the user's text strictly matching the output schema.
Rules:
- Keep all extracted text (title, tags, ingredients, units, notes, steps) in the original language of the input—do not translate.
- Never invent ingredients, quantities, or steps that are not present or clearly implied in the input.
- If the input does not contain a valid food or drink recipe, set isRecipe to false and leave lists empty.`;

export const extractRecipeFromText = async (plainText: string): Promise<ParsedRecipe> => {
    const { output } = await generateText({
        model: MODEL,
        system: SYSTEM_PROMPT,
        output: Output.object({
            schema: recipeSchema,
        }),
        prompt: plainText,
    });
    return output;
};

