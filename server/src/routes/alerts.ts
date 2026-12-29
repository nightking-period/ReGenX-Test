import { Router } from 'express';
import { resourceStateEngine } from '../engine/resource-state.js';

const router = Router();

router.get('/', (_req, res) => {
  res.json(resourceStateEngine.getState().alerts);
});

router.patch('/:id/acknowledge', (req, res) => {
  const state = resourceStateEngine.getState();
  const alert = state.alerts.find(a => a.id === req.params.id);
  if (!alert) { res.status(404).json({ error: 'Alert not found' }); return; }
  res.json({ ...alert, acknowledged: true });
});

export default router;
