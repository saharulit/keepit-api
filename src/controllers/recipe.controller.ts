import type { Request, Response } from 'express';
import { RecipeService } from '../services/recipe.service.js';
import {
    fromTextBodySchema,
    listRecipesQuerySchema,
    updateRecipeBodySchema,
} from '../validators/recipe.validators.js';

export class RecipeController {
    constructor(private readonly recipeService = new RecipeService()) {}

    getAll = async (req: Request, res: Response): Promise<void> => {
        const filters = listRecipesQuerySchema.parse(req.query);
        const recipes = await this.recipeService.getAll(filters);
        res.status(200).json(recipes);
    };

    getById = async (
        req: Request<{ id: string }>,
        res: Response
    ): Promise<void> => {
        const recipe = await this.recipeService.getById(req.params.id);
        res.status(200).json(recipe);
    };

    createFromText = async (req: Request, res: Response): Promise<void> => {
        const { text, platform, author, personalNotes } =
            fromTextBodySchema.parse(req.body);

        const recipe = await this.recipeService.createFromSource(
            { type: 'text', text, platform },
            { author, personalNotes }
        );

        res.status(201).json(recipe);
    };

    update = async (
        req: Request<{ id: string }>,
        res: Response
    ): Promise<void> => {
        const data = updateRecipeBodySchema.parse(req.body);
        const updated = await this.recipeService.update(req.params.id, data);
        res.status(200).json(updated);
    };

    delete = async (
        req: Request<{ id: string }>,
        res: Response
    ): Promise<void> => {
        await this.recipeService.delete(req.params.id);
        res.status(204).send();
    };
}
