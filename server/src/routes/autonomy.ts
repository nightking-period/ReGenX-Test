import { Router } from 'express';
import { resourceStateEngine } from '../engine/resource-state.js';

const router = Router();

router.get('/', (_req, res) => {
  const state = resourceStateEngine.getState();
  res.json(state.autonomyScore);
});

router.post('/mode', (req, res) => {
  const { mode } = req.body as { mode: string };
  const valid = ['AUTONOMOUS', 'SUPERVISED', 'MANUAL', 'EMERGENCY_STOP'];
  if (!valid.includes(mode)) {
    res.status(400).json({ error: 'Invalid mode' });
    return;
  }
  resourceStateEngine.setOperatingMode(mode as any);
  res.json({ operatingMode: mode });
});

export default router;
