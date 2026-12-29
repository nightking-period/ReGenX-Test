import { Router } from 'express';
import { resourceStateEngine } from '../engine/resource-state.js';

const router = Router();

router.get('/', (_req, res) => {
  const state = resourceStateEngine.getState();
  res.json(state.devices);
});

router.get('/supply', (_req, res) => {
  const state = resourceStateEngine.getState();
  res.json(state.supply);
});

router.get('/demand', (_req, res) => {
  const state = resourceStateEngine.getState();
  res.json(state.demand);
});

export default router;
