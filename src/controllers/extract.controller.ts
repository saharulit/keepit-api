import type { Request, Response } from 'express';
import { ExtractService } from '../services/extract.service.js';
import { extractFromTextBodySchema } from '../validators/extract.validators.js';

export class ExtractController {
    constructor(private readonly extractService = new ExtractService()) {}

    fromText = async (req: Request, res: Response): Promise<void> => {
        const { text, platform, author } = extractFromTextBodySchema.parse(
            req.body
        );

        const draft = await this.extractService.extractFromSource(
            { type: 'text', text, platform },
            { author }
        );

        res.status(200).json(draft);
    };
}
