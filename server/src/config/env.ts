import dotenv from 'dotenv';
dotenv.config({ path: '../.env' });

const rawCorsOrigin = process.env.CORS_ORIGIN || 'http://localhost:5173';

export const ENV = {
  PORT: parseInt(process.env.PORT || process.env.SERVER_PORT || '3001', 10),
  CORS_ORIGIN: rawCorsOrigin,
  CORS_ORIGINS: rawCorsOrigin === '*'
    ? '*' as const
    : rawCorsOrigin.split(',').map((o) => o.trim()).filter(Boolean),
  MQTT_BROKER_URL: process.env.MQTT_BROKER_URL || 'mqtt://localhost:1883',
  AI_API_KEY: process.env.AI_API_KEY || '',
  AI_MODEL: process.env.AI_MODEL || 'gemini-2.5-flash',
  NEO4J_URI: process.env.NEO4J_URI || 'bolt://localhost:7687',
  NEO4J_USERNAME: process.env.NEO4J_USERNAME || 'neo4j',
  NEO4J_PASSWORD: process.env.NEO4J_PASSWORD || '',
  BLOCKCHAIN_RPC_URL: process.env.BLOCKCHAIN_RPC_URL || 'http://127.0.0.1:8545',
  ML_SERVICE_URL: process.env.ML_SERVICE_URL || 'http://localhost:8000',
  NODE_ENV: process.env.NODE_ENV || 'development',
} as const;
