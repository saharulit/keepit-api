import 'dotenv/config';
import express, { type Request, type Response } from 'express';
import {extractRecipeFromText} from "./services/recipe-extractor.service.js";

const app = express();
const PORT = Number(process.env.PORT) || 3000;

app.use(express.json());

app.get('/health', (_req: Request, res: Response) => {
  res.status(200).json({
    status: 'ok',
    timestamp: new Date().toISOString(),
  });
});

app.post('/api/recipes/from-text', async (_req: Request, res: Response) => {
  const x = await extractRecipeFromText(_req.body.text);
  res.status(200).json({
    output: x,
    timestamp: new Date().toISOString(),
  });
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});

export default app;
