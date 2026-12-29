import express from 'express';
import { createServer } from 'http';
import { Server as SocketIOServer } from 'socket.io';
import cors from 'cors';
import { ENV } from './config/env.js';
import { setupWebSocketHandlers } from './websocket/handlers.js';
import healthRouter from './routes/health.js';
import resourcesRouter from './routes/resources.js';
import matchesRouter from './routes/matches.js';
import transactionsRouter from './routes/transactions.js';
import impactRouter from './routes/impact.js';
import autonomyRouter from './routes/autonomy.js';
import simulationRouter from './routes/simulation.js';
import aiRouter from './routes/ai.js';
import alertsRouter from './routes/alerts.js';
import traceRouter from './routes/trace.js';

const app = express();
const httpServer = createServer(app);

const io = new SocketIOServer(httpServer, {
  cors: {
    origin: ENV.CORS_ORIGINS,
    methods: ['GET', 'POST'],
  },
});

app.use(cors({ origin: ENV.CORS_ORIGINS }));
app.use(express.json());

// Routes
app.use('/api/health', healthRouter);
app.use('/api/resources', resourcesRouter);
app.use('/api/matches', matchesRouter);
app.use('/api/transactions', transactionsRouter);
app.use('/api/impact', impactRouter);
app.use('/api/autonomy', autonomyRouter);
app.use('/api/simulation', simulationRouter);
app.use('/api/ai', aiRouter);
app.use('/api/alerts', alertsRouter);
app.use('/api/trace', traceRouter);

app.post('/api/emergency-stop', async (_req, res) => {
  const { safetyEngine } = await import('./engine/safety.js');
  const { resourceStateEngine } = await import('./engine/resource-state.js');
  safetyEngine.activateEmergencyStop();
  resourceStateEngine.setOperatingMode('EMERGENCY_STOP');
  res.json({ message: 'EMERGENCY STOP ACTIVATED' });
});

app.get('/', (_req, res) => {
  res.json({ service: 'ReGenX Backend', version: '2.0', status: 'ONLINE' });
});

setupWebSocketHandlers(io);

httpServer.listen(ENV.PORT, () => {
  console.log(`\n╔══════════════════════════════════════╗`);
  console.log(`║     ReGenX 2.0 Backend — ONLINE      ║`);
  console.log(`╠══════════════════════════════════════╣`);
  console.log(`║  API   http://localhost:${ENV.PORT}          ║`);
  console.log(`║  WS    ws://localhost:${ENV.PORT}            ║`);
  console.log(`╚══════════════════════════════════════╝\n`);
});

// Auto-start simulation in demo mode
const { simulationEngine } = await import('./engine/simulation.js');
const { startAutonomyLoop } = await import('./engine/autonomy-loop.js');
startAutonomyLoop();
simulationEngine.start();

export { io, httpServer };
