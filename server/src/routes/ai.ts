import { Router } from 'express';
import { resourceStateEngine } from '../engine/resource-state.js';

const router = Router();

// Stub: will be replaced by Agent 6 (AI + Knowledge Graph)
router.post('/query', (req, res) => {
  const { query } = req.body as { query: string };
  res.json({
    response: `[MockDemoAdapter] Query received: "${query}". AI agent not yet connected.`,
    decisions: resourceStateEngine.getState().aiDecisions.slice(0, 5),
  });
});

router.get('/decisions', (_req, res) => {
  res.json(resourceStateEngine.getState().aiDecisions);
});

export default router;
