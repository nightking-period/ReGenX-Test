import { Router } from 'express';
import { resourceStateEngine } from '../engine/resource-state.js';
import { simulationEngine } from '../engine/simulation.js';

const router = Router();

router.post('/start', (_req, res) => {
  simulationEngine.start();
  res.json(resourceStateEngine.getState().simulationState);
});

router.post('/stop', (_req, res) => {
  simulationEngine.stop();
  res.json(resourceStateEngine.getState().simulationState);
});

router.post('/pause', (_req, res) => {
  simulationEngine.pause();
  res.json(resourceStateEngine.getState().simulationState);
});

router.post('/reset', (_req, res) => {
  simulationEngine.reset();
  res.json(resourceStateEngine.getState().simulationState);
});

router.post('/speed', (req, res) => {
  const { speed } = req.body as { speed: number };
  resourceStateEngine.updateSimulationState({ speed });
  res.json(resourceStateEngine.getState().simulationState);
});

router.post('/scenario/:id', (req, res) => {
  const { id } = req.params;
  simulationEngine.setScenario(id);
  res.json(resourceStateEngine.getState().simulationState);
});

export default router;
