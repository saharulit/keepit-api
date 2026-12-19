import { Router } from 'express';
import { ExtractController } from '../controllers/extract.controller.js';

export const extractRouter = Router();
const extractController = new ExtractController();

extractRouter.post('/from-text', extractController.fromText);
