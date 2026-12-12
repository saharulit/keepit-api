import { generateText, Output } from "ai";
import { google } from "@ai-sdk/google";
import {recipeSchema} from "../types/recipe.schema.js";

const MODEL = google("gemini-3.5-flash-lite");

export const extractRecipeFromText = async (plainText: string) => {
    const { output } = await generateText({
        model: MODEL,
        output: Output.object({
            schema: recipeSchema,
        }),
        prompt: plainText,
    });
    return output;
};

