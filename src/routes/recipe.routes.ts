import { Router } from 'express';
import { RecipeController } from '../controllers/recipe.controller.js';

export const recipeRouter = Router();
const recipeController = new RecipeController();

recipeRouter.get('/', recipeController.getAll);
recipeRouter.get('/:id', recipeController.getById);
recipeRouter.post('/from-text', recipeController.createFromText);
recipeRouter.patch('/:id', recipeController.update);
recipeRouter.delete('/:id', recipeController.delete);
