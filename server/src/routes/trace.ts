import { Router } from 'express';
import { resourceStateEngine } from '../engine/resource-state.js';

const router = Router();

router.get('/:traceId', (req, res) => {
  const trace = resourceStateEngine.getTrace(req.params.traceId);
  if (!trace) { res.status(404).json({ error: 'Trace not found' }); return; }
  res.json(trace);
});

router.get('/', (_req, res) => {
  res.json(resourceStateEngine.getAllTraces());
});

export default router;
