import { Router } from 'express';
import { resourceStateEngine } from '../engine/resource-state.js';

const router = Router();

router.get('/', (_req, res) => {
  const state = resourceStateEngine.getState();
  res.json({
    backend: 'ONLINE',
    timestamp: Date.now(),
    systemHealth: state.systemHealth,
    operatingMode: state.operatingMode,
    simulationStatus: state.simulationState.status,
  });
});

export default router;
