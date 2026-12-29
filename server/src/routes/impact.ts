import { Router } from 'express';
import { resourceStateEngine } from '../engine/resource-state.js';

const router = Router();

router.get('/', (_req, res) => {
  const state = resourceStateEngine.getState();
  res.json(state.impactMetrics);
});

export default router;
