import type { NextFunction, Request, Response } from 'express';
import { ZodError } from 'zod';
import { AppError } from '../errors/app-error.js';

const isMalformedJsonError = (err: unknown): boolean =>
    err instanceof SyntaxError &&
    'status' in err &&
    (err as { status?: unknown }).status === 400 &&
    'body' in err;

export const errorHandler = (
    err: unknown,
    _req: Request,
    res: Response,
    _next: NextFunction
): void => {
    if (err instanceof AppError) {
        res.status(err.statusCode).json({ error: err.message });
        return;
    }

    if (err instanceof ZodError) {
        res.status(400).json({
            error: 'Validation error',
            details: err.issues,
        });
        return;
    }

    if (isMalformedJsonError(err)) {
        res.status(400).json({ error: 'Invalid JSON payload' });
        return;
    }

    console.error(err);
    res.status(500).json({ error: 'Internal server error' });
};
