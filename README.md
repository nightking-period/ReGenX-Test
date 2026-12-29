# ReGenX 2.0 — Autonomous AI Resource Exchange Network

> **Complete Project Reference, End-to-End Workflow, Architecture, Contracts, and Implementation Plan**
>
> **Tagline:** *"Turning Waste into Worth"* — An AI-powered, safety-gated autonomous resource operating system that **senses, understands, predicts, matches, optimizes, executes, verifies, rewards, and learns** across localized energy, water, thermal, and waste flows.

This single consolidated document combines **all project documentation** (the root `README.md`, `ml/README.md`, and the complete `docs/REGENX_MASTER_PLAN.md` encompassing `EXISTING_ARCHITECTURE.md`, `FINAL_IMPLEMENTATION_PLAN.md`, `AGENT_ARCHITECTURE.md`, `SHARED_CONTRACTS.md`, and `PROJECT_STATE.md`) along with a verified walkthrough of the **entire implemented codebase workflow**.

---

## Table of Contents

1. [Executive Summary & Product Vision](#1-executive-summary--product-vision)
2. [End-to-End Project Workflow (Actual Codebase Implementation)](#2-end-to-end-project-workflow-actual-codebase-implementation)
3. [Implementation Status: Implemented vs. Planned](#3-implementation-status-implemented-vs-planned)
4. [Quick Start, Run Commands & Environment Variables](#4-quick-start-run-commands--environment-variables)
5. [Technology Stack & Directory Structure](#5-technology-stack--directory-structure)
6. [Core Architecture & System Principles](#6-core-architecture--system-principles)
7. [Subsystem Specifications](#7-subsystem-specifications)
   - [7.1 Resource State Engine](#71-resource-state-engine)
   - [7.2 Simulation & City-Scale Engine](#72-simulation--city-scale-engine)
   - [7.3 Resource Matching, Optimization & Valuation](#73-resource-matching-optimization--valuation)
   - [7.4 Impact Engine & Autonomy Score](#74-impact-engine--autonomy-score)
   - [7.5 Machine Learning Service (`/ml`)](#75-machine-learning-service-ml)
   - [7.6 AI Agent & Knowledge Graph Architecture](#76-ai-agent--knowledge-graph-architecture)
   - [7.7 3D Digital Twin & Command Center UI](#77-3d-digital-twin--command-center-ui)
   - [7.8 IoT, Hardware & Hardware-in-the-Loop](#78-iot-hardware--hardware-in-the-loop)
   - [7.9 Blockchain, ReGenCredits & DelFlow](#79-blockchain-regencredits--delflow)
   - [7.10 Safety Policy Engine, Security & Human Override](#710-safety-policy-engine-security--human-override)
8. [The 23-Step Autonomous Execution Loop](#8-the-23-step-autonomous-execution-loop)
9. [SIH Demo Scenarios & Judge Walkthrough](#9-sih-demo-scenarios--judge-walkthrough)
10. [Shared Data Contracts (`contracts/v1`, v1.1)](#10-shared-data-contracts-contractsv1-v11)
11. [API, WebSocket & MQTT Specifications](#11-api-websocket--mqtt-specifications)
12. [Frontend Architecture, Firebase Data Model & Technical Debt Audit](#12-frontend-architecture-firebase-data-model--technical-debt-audit)
13. [Multi-Agent Architecture & Wave Execution Plan](#13-multi-agent-architecture--wave-execution-plan)
14. [Testing, Observability, Performance, Failure Recovery & Roadmap](#14-testing-observability-performance-failure-recovery--roadmap)

---

## 1. Executive Summary & Product Vision

**ReGenX 2.0** is an **Autonomous AI Resource Exchange Network** built as a Smart India Hackathon (SIH) prototype. Rather than being a passive dashboard with AI bolted on, it is designed as an **autonomous resource operating system** for localized peer-to-peer and community-scale resource sharing:

- **Primary Resources (Full Support):** `ELECTRICITY` (kWh) and `WATER` (L)
- **Extensible Resources (Schema-Ready):** `THERMAL` (kWh) and `WASTE` (kg), with future extensibility to EV capacity, Carbon Credits, and Logistics.
- **Core Operational Loop:**
  ```text
  SENSE → UNDERSTAND → PREDICT → MATCH → OPTIMIZE → EXECUTE → VERIFY → REWARD → LEARN
  ```

### SIH Priority Strategy
- **Tier A (Must Work Perfectly):** Resource State Engine, Simulation, ML Prediction, Resource Matching, Optimization, Safety Engine, Autonomous Decision Loop, Digital Twin, Command Center, SIH Demo Mode.
- **Tier B (Must Work Functionally):** Knowledge Graph, AI Agent, ReGenCredits, IoT/MQTT, Hardware integration.
- **Tier C (Credibility Layer):** Blockchain settlement, transaction verification, immutable audit trail.

---

## 2. End-to-End Project Workflow (Actual Codebase Implementation)

This section traces the **exact runtime execution flow** across the four layers currently present in the repository (`src/`, `server/`, `contracts/v1/`, and `ml/`).

### 2.1 System Runtime Topology

```text
┌───────────────────────────────────────────────────────────────────────────────┐
│                            REGENX 2.0 RUNTIME                                 │
├────────────────────────┬────────────────────────┬─────────────────────────────┤
│  Frontend (React/Vite) │  Backend (Node/Express)│  ML Service (Python FastAPI)│
│  http://localhost:5173 │  http://localhost:3001 │  http://localhost:8000      │
│                        │                        │                             │
│  App.tsx               │  server/src/index.ts   │  ml/main.py                 │
│  ├─ Auth (Firebase)    │  ├─ Express REST API   │  ├─ LinearRegression (Elec) │
│  ├─ P2P Marketplace    │  ├─ Socket.IO Server   │  ├─ LinearRegression (Water)│
│  │  (Firestore + Maps) │  ├─ SimulationEngine   │  ├─ Sinusoidal Solar Model  │
│  ├─ Bills & Receipts   │  ├─ ResourceStateEngine│  └─ IsolationForest /       │
│  └─ Command Center     │  ├─ AutonomyLoop       │     Z-Score Anomaly Detector│
│     ├─ Zustand Store   │  └─ SafetyPolicyEngine │                             │
│     ├─ Socket.IO Hook  │                        │                             │
│     └─ 3D Digital Twin │                        │                             │
└───────────┬────────────┴───────────┬────────────┴─────────────────────────────┘
            │                        │
            │  WebSocket (Socket.IO) │  /api/* Vite proxy (dev)
            └────────────────────────┘
```

### 2.2 Frontend Boot, Auth & Navigation Workflow (`src/`)

1. **Entry (`src/main.tsx` → `src/App.tsx`):**
   - `AppContent` renders a 3-second `LoadingScreen` splash on initial mount.
   - Simultaneously, `useSocket()` (`src/hooks/useSocket.ts`) initializes a **module-level singleton** Socket.IO client connecting to `VITE_BACKEND_URL` (default `http://localhost:3001`) using `['websocket', 'polling']`.
   - `onAuthStateChange` (`src/lib/auth.ts`) subscribes to Firebase Auth (`onAuthStateChanged`). When a user logs in or signs up, `App.tsx` sets `isLoggedIn = true` and routes to `'dashboard'`.
2. **State-Driven Routing (`src/App.tsx`):**
   - **Public pages:** `'home'` (`HomePage`), `'platform'` (`PlatformPage`), `'about'` (`AboutPage`), `'login'` (`LoginPage`), `'join'` (`JoinPage`).
   - **Authenticated shell (`DashboardLayout.tsx`):** Sidebar navigation switches `dashboardPage` between:
     - `'command-center'` → Lazy-loaded `CommandCenter` wrapped in `ErrorBoundary` + `Suspense`
     - `'overview'` → `DashboardOverview` (personal summary cards and charts)
     - `'bills'` → `BillsPage` (Firebase utility bills + marketplace payments + jsPDF receipts)
     - `'marketplace'` → `MarketplacePage` (Firestore listings + Google Maps via `MarketplaceMap` + `MarketplaceModal`)
     - `'settings'` → `SettingsPage` (profile and password management via Firebase Auth)

### 2.3 Backend Boot & Simulation → State → WebSocket Loop (`server/`)

1. **Server Initialization (`server/src/index.ts`):**
   - Loads environment config (`server/src/config/env.ts` reading `../.env`).
   - Mounts Express REST routers under `/api/health`, `/api/resources`, `/api/matches`, `/api/transactions`, `/api/impact`, `/api/autonomy`, `/api/simulation`, `/api/ai`, `/api/alerts`, `/api/trace`, plus `POST /api/emergency-stop`.
   - Attaches Socket.IO via `setupWebSocketHandlers(io)` (`server/src/websocket/handlers.ts`).
   - Calls `startAutonomyLoop()` (`server/src/engine/autonomy-loop.ts`) and **auto-starts** `simulationEngine.start()` (`server/src/engine/simulation.ts`).
2. **Every 1-Second Simulation Tick (`SimulationEngine.tick()`):**
   - Advances `simulatedHour` by `1/60` (1 real second = 1 simulated minute, initialized at `8:00 AM` with `10 kWh` battery and `0.2` cloud cover).
   - Computes:
     - **Solar generation:** Sinusoidal curve peaking at noon (`SOLAR_MAX_KW = 8.0`), attenuated by drifting `cloudCover`.
     - **Electricity demand:** Base load (`3.5 + 1.5 kW`) + Gaussian morning (`8 AM`) & evening (`7 PM`) peaks + ±10% noise.
     - **Water demand:** Base (`50 L`) + morning (`7 AM`) & evening (`8 PM`) spikes + ±15% noise.
     - **Battery level:** Charges on positive surplus, discharges on deficit within `[0, 20]` kWh.
     - **Scenario modifiers:** Applies active scenario overrides (`SOLAR_SURPLUS`, `EV_DEMAND_SPIKE`, `WATER_LEAK`, `SOLAR_FAILURE`, `GRID_PEAK`, `CASCADE_FAILURE`, `FULL_AUTONOMOUS_DEMO`).
   - Pushes updated `ELECTRICITY` and `WATER` supply/demand and `tick` into `resourceStateEngine`.
   - When `surplus > 1.0` and `tickCount % 10 === 0`, `triggerBasicMatch()` creates a `ResourceMatch` (`HOUSE_A_SOLAR → EV_STATION_B`, up to `3.0 kWh`, score `70–95`, with rejected alternatives `HOUSE_C` and `BUILDING_D`), logs an `AIDecision` with a unique `traceId`, increments `ImpactMetrics`, and updates `AutonomyScore` + `operatingMode`.
3. **State Change & Safety Validation (`ResourceStateEngine` + `AutonomyLoop`):**
   - Every mutation on `ResourceStateEngine` invokes `notifyListeners()`.
   - **Listener 1 (`autonomy-loop.ts`):** Skips if `EMERGENCY_STOP`, `MANUAL`, or simulation not `RUNNING`. For any `PROPOSED` match, runs `safetyEngine.validate(...)` (10 deterministic checks, capped at `10 tx/min`). In `SUPERVISED` mode it holds for human approval; in `AUTONOMOUS` mode it logs execution.
   - **Listener 2 (`websocket/handlers.ts`):** Emits `'resource:state:update'` with the full `ResourceState` to all connected Socket.IO clients (and sends current state immediately upon `'connection'`).
4. **Client State Sync & Command Center Controls:**
   - `useSocket.ts` receives `'resource:state:update'` and writes it into `useResourceStore` (`src/store/resourceStore.ts`).
   - All Command Center components (`KPICards`, `ResourceFlowPanel`, `AIDecisionPanel`, `AutonomyPanel`, `AlertsPanel`, `SystemHealthPanel`, `ImpactPanel`, and 3D `SmartCityScene`) reactively re-render from Zustand.
   - User interactions in `DemoControlPanel` emit Socket.IO events (`simulation:scenario`, `simulation:reset`, `simulation:speed`), and clicking **⚠ Emergency Stop** in `CommandCenter.tsx` immediately sets local mode to `EMERGENCY_STOP` and posts to `/api/emergency-stop` (activating `safetyEngine.activateEmergencyStop()`).

### 2.4 Firebase P2P Marketplace, Billing & Receipt Workflow (`src/lib/`)

1. **Sign-Up (`src/lib/auth.ts`):** `createUserWithEmailAndPassword` creates the user, then writes `profiles/{uid}` and initializes `regen_credits/{uid}` (`balance: 0`).
2. **Marketplace Trade (`src/lib/marketplace.ts`):**
   - `buyResource` / `sellResource` validate the listing in Firestore `marketplace_listings`, decrement `quantity` (deactivating when `0`), record a document in `marketplace_transactions`, add a billing entry in `marketplace_payments`, store receipt metadata in `receipts`, and award `regen_credits` (5% of total cost to buyer, 10% to seller).
3. **Payments & Receipts (`src/lib/payments.ts`, `src/lib/receipts.ts`):**
   - Simulates payment gateway processing for utility bills and generates downloadable PDF receipts via `jsPDF`.

### 2.5 Python ML Microservice Workflow (`ml/main.py`)

1. **Startup Lifespan:** Generates 720 synthetic hourly samples (30 days × 24 hours) with cyclical hour features (`sin_hour`, `cos_hour`), temperature, cloud cover, and day-of-week, and fits two `scikit-learn` `LinearRegression` models (`ELECTRICITY` and `WATER`).
2. **Inference Endpoints:**
   - `POST /predict/demand`: Predicts demand with optional recency blending (`0.7 * model + 0.3 * mean(last 3 readings)`).
   - `POST /predict/solar`: Evaluates sinusoidal daytime curve (6 AM–6 PM) with cloud attenuation (`1 - cloud_cover * 0.7`) and temperature derating (`-0.4%/°C` above 25 °C).
   - `POST /detect/anomaly`: Uses `IsolationForest` (`n_estimators=100, contamination=0.1`) when `len(historical_values) >= 5`, or falls back to a 3-sigma Z-score check when fewer than 5 historical values are provided.

---

## 3. Implementation Status: Implemented vs. Planned

To avoid confusion between **what runs in the codebase today** and **what is specified in the master architecture**, the table below summarizes exact status:

| Layer / Module | Current Codebase Status | Notes |
|---|---|---|
| **Frontend React + Vite + Tailwind v4** | ✅ Implemented | `src/` flattened properly (`src/lib/`, `src/types/` already moved out of `src/src/`) |
| **Command Center UI (9 panels)** | ✅ Implemented | `CommandCenter`, `KPICards`, `ResourceFlowPanel`, `AIDecisionPanel`, `AutonomyPanel`, `AlertsPanel`, `SystemHealthPanel`, `ImpactPanel`, `DemoControlPanel` |
| **3D Digital Twin (Three.js / R3F)** | ✅ Implemented | `DigitalTwinPanel`, `SmartCityScene`, `Building3D`, `ResourceFlowLine` (renders live store or 8-entity demo scene fallback) |
| **Zustand Store + Socket.IO Client** | ✅ Implemented | `src/store/resourceStore.ts`, `src/hooks/useSocket.ts`, `src/hooks/useResourceState.ts` |
| **Shared Contracts (`contracts/v1/`)** | ✅ Implemented (v1.1) | All 14 TypeScript schema files + barrel `index.ts` |
| **Node/Express + Socket.IO Server** | ✅ Implemented | `server/src/index.ts`, 10 route modules, WS handlers |
| **ResourceStateEngine & SafetyPolicyEngine** | ✅ Implemented | `resource-state.ts`, `safety.ts` (10 checks), `autonomy-loop.ts` |
| **SimulationEngine & Scenarios** | ✅ Implemented | `simulation.ts`, `city-generator.ts`, 5 scenario files in `server/scenarios/` + 8 scenario branches in `simulation.ts` |
| **Multi-Factor Matching Function** | ⚠️ Partial | `calculateMatchScore()` exists in `server/src/engine/matching.ts`; `simulation.ts` uses `triggerBasicMatch()` |
| **Python FastAPI ML Service** | ✅ Implemented (Standalone) | `ml/main.py` runs on `:8000` with `LinearRegression` + `IsolationForest` / Z-score; backend integration is not yet wired |
| **Routing (`react-router-dom`)** | ⚠️ Partial | Installed in `package.json`; `App.tsx` still uses `useState` page switching |
| **AI Agent / Knowledge Graph / IoT / Blockchain** | 📋 Planned / Stubbed | `/api/ai/query` returns `MockDemoAdapter`; `server/src/ai/`, `graph/`, `iot/`, `blockchain/`, `hardware/`, `tests/` are not yet created |
| **Automated Tests & `firestore.rules`** | 📋 Planned | Zero test files and no `firestore.rules` in workspace yet |

---

## 4. Quick Start, Run Commands & Environment Variables

### 4.1 Installation & Startup

```bash
# 1. Install frontend dependencies
npm install

# 2. Install backend dependencies
npm run server:install
```

Open separate terminals to run services:

**Terminal 1 — Frontend (Vite on `http://localhost:5173`)**
```bash
npm run dev
```

**Terminal 2 — Backend (Express + Socket.IO on `http://localhost:3001`)**
```bash
npm run server
```
> The backend auto-starts `autonomy-loop` and `simulationEngine` on boot. Log in on the frontend and open **⚡ Command Center** in the sidebar to see live WebSocket data.

**Terminal 3 — Optional ML Service (FastAPI on `http://localhost:8000`)**
```bash
cd ml
pip install -r requirements.txt
uvicorn main:app --host 0.0.0.0 --port 8000 --reload
```

**Single-Command Demo Script (Windows, defined in `package.json`):**
```bash
npm run regenx:demo
# Runs: start cmd /k npm run server & npm run dev
```

### 4.2 Available NPM Scripts

**Root `package.json`:**
- `npm run dev` — Start Vite dev server (`:5173`, proxies `/api` to `:3001`)
- `npm run build` — Build frontend bundle to `dist/`
- `npm run typecheck` — Run `tsc --noEmit`
- `npm run preview` — Preview production frontend build
- `npm run server` — Run `npm run dev --prefix server`
- `npm run server:install` — Install dependencies in `server/`
- `npm run regenx:demo` — Launch server + frontend concurrently on Windows

**Backend `server/package.json`:**
- `npm run dev` — `tsx watch src/index.ts`
- `npm run build` — `tsc`
- `npm run start` — `node dist/index.js`

### 4.3 Environment Variables

Copy `.env.example` to `.env` in the workspace root and configure:

```env
# ── Existing Frontend Credentials (Firebase + Maps) ──
VITE_FIREBASE_API_KEY=your_firebase_api_key_here
VITE_FIREBASE_AUTH_DOMAIN=your_project_id.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_project_id.firebasestorage.app
VITE_FIREBASE_MESSAGING_SENDER_ID=your_messaging_sender_id
VITE_FIREBASE_APP_ID=your_app_id
VITE_FIREBASE_MEASUREMENT_ID=G-XXXXXXXXXX
VITE_GOOGLE_MAPS_API_KEY=your_google_maps_api_key_here

# ── Frontend Backend/WS URLs (optional; default to localhost:3001) ──
VITE_BACKEND_URL=http://localhost:3001
VITE_WS_URL=ws://localhost:3001

# ── Backend Server (server/src/config/env.ts) ──
SERVER_PORT=3001
CORS_ORIGIN=http://localhost:5173
NODE_ENV=development

# ── ML Service ──
ML_SERVICE_URL=http://localhost:8000

# ── AI / LLM (Planned Adapters) ──
AI_API_KEY=
AI_MODEL=gemini-2.5-flash

# ── MQTT Broker (Planned IoT Layer) ──
MQTT_BROKER_URL=mqtt://localhost:1883
MQTT_USERNAME=
MQTT_PASSWORD=

# ── Knowledge Graph (Planned Neo4j Adapter) ──
NEO4J_URI=bolt://localhost:7687
NEO4J_USERNAME=neo4j
NEO4J_PASSWORD=

# ── Blockchain (Planned Hardhat / EVM) ──
BLOCKCHAIN_RPC_URL=http://127.0.0.1:8545
BLOCKCHAIN_PRIVATE_KEY=
SMART_CONTRACT_ADDRESS=
```

---

## 5. Technology Stack & Directory Structure

### 5.1 Technology Stack

| Layer | Technologies & Versions (from `package.json`, `server/package.json`, `ml/requirements.txt`) |
|---|---|
| **Frontend UI** | React `18.3.1`, TypeScript `5.6.2`, Vite `6.3.5`, Tailwind CSS v4 (`@tailwindcss/vite`), Radix UI (`@radix-ui/react-*`), Framer Motion (`motion` `^12.0.0`), Lucide React `^0.487.0`, Sonner `^2.0.3` |
| **3D & Visualization** | Three.js `^0.185.1`, `@react-three/fiber` `^8.18.0`, `@react-three/drei` `^9.122.0`, Recharts `^2.15.2`, `@react-google-maps/api` `^2.20.8`, jsPDF `^2.5.2` |
| **State & Real-Time** | Zustand `^5.0.15`, `socket.io-client` `^4.8.3`, `react-router-dom` `^7.18.2` (installed) |
| **Auth & Cloud DB** | Firebase Auth + Cloud Firestore (`firebase` `^12.10.0`) |
| **Backend Server** | Node.js (≥ 18), Express `^4.21.2`, Socket.IO `^4.8.1`, TypeScript `^5.7.3`, `tsx`, `cors`, `dotenv` |
| **ML Microservice** | Python FastAPI `0.115.0`, Uvicorn `0.32.0`, NumPy `2.0.2`, scikit-learn `1.5.2`, Pandas `2.2.3`, HTTPX `0.27.2` |

### 5.2 Actual Current Repository Structure

```text
regenx test/
├── .env / .env.example
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
├── README.md                            # Single consolidated documentation (this file)
├── contracts/
│   └── v1/                              # 15 shared TypeScript schema files (v1.1)
│       ├── index.ts
│       ├── ai-decision.ts
│       ├── alert.ts
│       ├── autonomy.ts
│       ├── device.ts
│       ├── digital-twin.ts
│       ├── graph.ts
│       ├── impact.ts
│       ├── match.ts
│       ├── prediction.ts
│       ├── regen-credits.ts
│       ├── resource-state.ts
│       ├── resource.ts
│       ├── transaction.ts
│       └── valuation.ts
├── ml/
│   ├── main.py                          # FastAPI ML service (:8000)
│   └── requirements.txt
├── server/
│   ├── package.json
│   ├── tsconfig.json
│   ├── scenarios/                       # Scenario metadata definitions
│   │   ├── index.ts
│   │   ├── solar-surplus.ts
│   │   ├── ev-demand-spike.ts
│   │   ├── water-leak.ts
│   │   ├── cascade-failure.ts
│   │   └── full-autonomous.ts
│   └── src/
│       ├── index.ts                     # Express + Socket.IO entry (:3001)
│       ├── config/env.ts
│       ├── engine/
│       │   ├── resource-state.ts        # Central ResourceStateEngine
│       │   ├── simulation.ts            # SimulationEngine (8 scenarios)
│       │   ├── matching.ts              # 9-factor calculateMatchScore
│       │   ├── safety.ts                # 10-point SafetyPolicyEngine
│       │   ├── autonomy-loop.ts         # Reactive safety/autonomy loop
│       │   └── city-generator.ts        # Seeded VirtualCityGenerator
│       ├── routes/                      # 10 Express routers (health, resources, matches, etc.)
│       └── websocket/handlers.ts        # Socket.IO server handlers
└── src/
    ├── main.tsx
    ├── App.tsx
    ├── index.css / styles/globals.css
    ├── DEMO_USERS_SCRIPT.sql            # Legacy Supabase artifact
    ├── constants/resources.ts
    ├── hooks/
    │   ├── useSocket.ts
    │   └── useResourceState.ts
    ├── store/resourceStore.ts           # Zustand global store
    ├── lib/                             # auth.ts, firebaseClient.ts, marketplace.ts, payments.ts, receipts.ts
    ├── types/database.types.ts
    └── components/
        ├── command-center/              # 9 live Command Center components
        ├── digital-twin/                # 4 React Three Fiber components + index.ts
        ├── sections/                    # 7 landing/platform marketing sections
        ├── shared/                      # FloatingShapes, GridPattern, FloatingDataElements
        ├── ui/                          # Shadcn/Radix UI primitives
        └── ...                          # HomePage, PlatformPage, AboutPage, LoginPage, JoinPage,
                                         # DashboardLayout, DashboardOverview, BillsPage,
                                         # MarketplacePage, MarketplaceMap, MarketplaceModal,
                                         # PaymentModal, SettingsPage, Navbar, FloatingButtons,
                                         # LoadingScreen, ErrorBoundary
```

### 5.3 Target Master Plan Structure (Future Complete Expansion)

The Master Plan additionally defines directories for Wave 1–5 expansion:
- `server/src/graph/` (Knowledge Graph interface + `InMemoryGraphAdapter` + `Neo4jGraphAdapter`)
- `server/src/ai/` (`LLMProvider` + `GeminiAdapter`, `OpenAIAdapter`, `OllamaAdapter`, `MockDemoAdapter` + read-only tool functions)
- `server/src/iot/` (`mqtt-client.ts`, `device-registry.ts`, `SimulationDeviceAdapter`, `ESP32DeviceAdapter`)
- `server/src/blockchain/` (`provider.ts`, Hardhat local ledger fallback)
- `server/src/engine/` additions (`optimization.ts`, `valuation.ts`, `impact.ts`, `autonomy.ts`, `regen-credits.ts`)
- `blockchain/` (`ReGenXExchange.sol`, Hardhat tests/scripts)
- `hardware/` (ESP32 C/C++ Arduino firmware, BOM, wiring)
- `tests/` (Vitest unit, integration, contract, failure, E2E tests)
- `src/components/knowledge-graph/GraphViewer.tsx` and `src/components/blockchain/BlockchainPanel.tsx`

---

## 6. Core Architecture & System Principles

### 6.1 Six Non-Negotiable Architecture Principles

1. **THE LLM IS NOT THE RESOURCE ALLOCATION ENGINE** — Deterministic scoring and optimization engines make allocation decisions; the LLM strictly reasons over and explains decisions or answers read-only user queries.
2. **Unified Physical & Simulated Interface** — Simulation and physical hardware share the same `DeviceAdapter` (`HardwareAbstractionLayer`) contract.
3. **Graceful Degradation (Every Service Has a Fallback):**
   - ML Service down → Heuristic prediction
   - LLM unavailable → `MockDemoAdapter` (precomputed explanations)
   - Blockchain down → Local JSON ledger
   - MQTT down → Simulation mode
   - Neo4j down → `InMemoryGraphAdapter`
4. **Strict Control Gating:** `AI proposes → Policy validates → Safety validates → Human override (if SUPERVISED) → Execution`.
5. **Full Traceability & Explainability:** Every autonomous decision, match, and transaction carries a `traceId` (`DEC-...`) with inputs, candidate scores, rejected alternatives, and safety checks.
6. **Contract Discipline:** Shared TypeScript contracts in `contracts/v1/` are versioned (`v1.1`); modules cannot silently mutate schemas.

### 6.2 Full Pipeline Data Flow (Target Architecture)

```text
PHYSICAL/SIMULATED LAYER → IoT/MQTT Gateway → Resource State Engine
                                                     ↓
                                    ML Prediction ← Knowledge Graph
                                                     ↓
                                              Resource Matcher
                                                     ↓
                                           Optimization Engine
                                                     ↓
                                            Valuation Engine
                                                     ↓
                                             Safety Engine
                                                     ↓
                                               Execution
                                                     ↓
                                       Blockchain ← ReGenCredits
                                                     ↓
                                    Impact Engine → Digital Twin → Dashboard
```

The AI Agent observes the pipeline via read-only tools and surfaces explanations/recommendations to the Command Center.

---

## 7. Subsystem Specifications

### 7.1 Resource State Engine
- Implemented in `server/src/engine/resource-state.ts` as singleton `resourceStateEngine` (`ResourceStateEngine`).
- Maintains real-time in-memory `ResourceState`: `operatingMode`, `supply` & `demand` by `ResourceType`, `activeMatches`, `pendingTransactions`, `activeTransfers`, `completedTransactions` (capped at 100), `devices`, `alerts` (capped at 100), `predictions` (capped at 50), `aiDecisions` (capped at 50), `decisionLog` (capped at 500 traces), `regenCredits` totals, `systemHealth`, `simulationState`, `impactMetrics`, `autonomyScore`, and `digitalTwin`.
- Exposes `onStateChange(listener)` for reactive consumption by `AutonomyLoop` and Socket.IO broadcasts, plus `getTrace(traceId)` / `getAllTraces()` for audit inspection.

### 7.2 Simulation & City-Scale Engine
- **Simulation Engine (`server/src/engine/simulation.ts`):**
  - Tick interval: `1000 ms` (`1 real second = 1 simulated minute`).
  - **Solar:** Sinusoidal curve peaking at noon (`SOLAR_PEAK_HOUR = 12`, `SOLAR_MAX_KW = 8.0`), attenuated by drifting `cloudCover` (`1 - cloudCover * 0.7`).
  - **Electricity Demand:** Base load (`3.5 + 1.5 kW`) + morning peak (7–9 AM) + evening peak (6–9 PM) + ±10% noise.
  - **Water Demand:** Base flow (`50 L`) + morning (7 AM) & evening (8 PM) spikes + ±15% noise.
  - **EV Demand & Battery:** Battery capacity `20 kWh` charges on surplus (`+ surplus * 0.016`) and discharges on deficit.
  - **Deterministic Reset:** `simulationEngine.reset()` stops ticks and restores initial seed state (`batteryLevel: 10`, `cloudCover: 0.2`, `simulatedHour: 8`, `supply/demand: 0`).
- **City-Scale Generator (`server/src/engine/city-generator.ts`):**
  - `generateCity(config)` uses a deterministic LCG PRNG (`seededRandom(seed)`) to place `1..1000` virtual buildings around a center coordinate (default: Bangalore `12.9716, 77.5946`, radius `5 km`, 20 buildings, seed `42`) across types `residential`, `commercial`, `industrial`, `solar_farm`, `ev_station`, `water_plant` and zones `ZONE_A`–`ZONE_F`.
  - Digital Twin renders a representative subset (8–20 entities) while aggregate stats scale up to 1,000 buildings.

### 7.3 Resource Matching, Optimization & Valuation
- **Multi-Factor Matching Model (`server/src/engine/matching.ts`):**
  ```text
  MATCH_SCORE = Σ (wᵢ × fᵢ) × 100
  ```
  | Factor | Description | Weight |
  |---|---|---|
  | `f₁` `supplyCompatibility` | `min(1, producerSurplus / consumerDemand)` | `0.20` |
  | `f₂` `demandUrgency` | `CRITICAL=1.0`, `HIGH=0.8`, `MEDIUM=0.5`, `LOW=0.2` | `0.15` |
  | `f₃` `proximity` | `max(0, 1 - distanceKm / maxRangeKm)` | `0.15` |
  | `f₄` `transferEfficiency` | `max(0, 1 - distanceKm * 0.02)` (~2% loss/km) | `0.10` |
  | `f₅` `carbonBenefit` | Normalized carbon avoidance score | `0.10` |
  | `f₆` `economicBenefit` | Normalized cost savings score | `0.10` |
  | `f₇` `producerReliability` | Historical delivery reliability `[0, 1]` | `0.10` |
  | `f₈` `temporalAlignment` | Overlap between supply & demand windows | `0.05` |
  | `f₉` `capacityFit` | `1 - |surplus - demand| / max(surplus, demand)` | `0.05` |
  - Candidates above threshold (e.g., `60`) advance to optimization.
- **Optimization Engine (Planned Standalone Module):** Greedy weighted assignment (v1) across `N` producers × `M` consumers, architected behind an interface replaceable by linear programming or RL. Returns selected match, `estimatedBenefit`, `estimatedLoss`, `confidence`, and `rejectedAlternatives`.
- **Resource Valuation Engine (`contracts/v1/valuation.ts`):**
  ```text
  value = basePrice × scarcityMultiplier × urgencyPremium × (1 - distanceDiscount) × timeOfDayFactor × (1 + carbonPremium)
  ```
  - `BASE_PRICES` (ReGenCredits/unit): `ELECTRICITY: 8`, `WATER: 3`, `THERMAL: 6`, `WASTE: 2`.
  - `GRID_PRICES` (INR/unit reference): `ELECTRICITY: 8.5`, `WATER: 0.05`, `THERMAL: 7.0`, `WASTE: 1.0`.
  - `scarcityMultiplier` clamped to `[0.5, 3.0]`; `urgencyPremium` `0.8–1.5`; `timeOfDayFactor` `1.3` (peak 6–9 AM, 5–9 PM) or `0.8` (off-peak).

### 7.4 Impact Engine & Autonomy Score
- **Impact Metrics (`contracts/v1/impact.ts`):** Tracks `energyExchanged` (kWh), `waterExchanged` (L), `thermalExchanged` (kWh), `wasteRecovered` (kg), `co2Avoided` (kg), `peakLoadReduction` (kWh), `gridDependencyReduction` (%), `estimatedMoneySaved` (INR), `resourceWastageAvoided`, `successfulExchanges`, `networkUtilization` (`0–1`), `regenCreditsIssued`, and `source` (`'SIMULATION' | 'HARDWARE' | 'HYBRID'`).
- **Autonomy Score (`contracts/v1/autonomy.ts`):**
  ```text
  AUTONOMY_SCORE = Σ (wᵢ × componentScore)
  ```
  | Component | Weight |
  |---|---|
  | ML Prediction Confidence | `0.20` |
  | Resource Availability | `0.15` |
  | Matching Confidence | `0.15` |
  | Device Health | `0.15` |
  | Communication Health | `0.10` |
  | Safety Status | `0.10` |
  | Stale Data Detection | `0.10` |
  | Knowledge Graph Completeness | `0.05` |
  - Operating modes from `modeFromScore(score)`: `AUTONOMOUS` (`≥ 80%`), `SUPERVISED` (`50–79%`), `MANUAL` (`< 50%`), plus `EMERGENCY_STOP` (manual/safety override).

### 7.5 Machine Learning Service (`/ml`)
- FastAPI microservice (`ml/main.py`, v2.0) running on port `8000` with CORS enabled.
- **Implemented Models:**
  1. **Demand Forecaster (`ELECTRICITY` & `WATER`):** `sklearn.linear_model.LinearRegression` trained on 720 synthetic hourly samples using features `[hour, sin_hour, cos_hour, temperature, cloud_cover, day_of_week]`, blended at inference with recent historical demand (`0.7 * model + 0.3 * recent_avg`).
  2. **Solar Generation Predictor:** `SinusoidalSolarModel-v2.0` computing daytime curve (6 AM–6 PM) scaled by `panel_capacity_kw`, cloud cover (`1 - cloud_cover * 0.7`), and thermal derating above 25 °C (`-0.4%/°C`, floored at `0.8`).
  3. **Anomaly Detector:** Hybrid `IsolationForest` (`n_estimators=100, contamination=0.1, random_state=42`) when `≥ 5` historical readings exist; falls back to `> 3.0` standard-deviation Z-score when `< 5` points exist.
- *(Master Plan target also includes XGBoost/Random Forest variants, CSV/JSON `DataAdapter`, and MAE/RMSE/Precision/Recall/F1 tracking.)*

### 7.6 AI Agent & Knowledge Graph Architecture
- **AI Agent (Read-Only Reasoning Layer):**
  - Target `LLMProvider` abstraction supporting `GeminiAdapter`, `OpenAIAdapter`, `OllamaAdapter`, and `MockDemoAdapter` (currently active stub in `server/src/routes/ai.ts` and `websocket/handlers.ts`).
  - Read-only tool suite: `getResourceState`, `getPredictedDemand`, `findNearbyProducers`, `findNearbyConsumers`, `getMatchHistory`, `queryKnowledgeGraph`, `getDeviceStatus`, `getImpactMetrics`, `getAutonomyScore`.
  - Interaction points: post-optimization explanation, anomaly investigation, natural-language user queries, scenario analysis.
- **Knowledge Graph (`contracts/v1/graph.ts`):**
  - `KnowledgeGraphInterface` supporting `InMemoryGraphAdapter` (default/fallback) and `Neo4jGraphAdapter` (optional).
  - **17 Node Types:** `User`, `Building`, `Device`, `SolarPanel`, `Battery`, `Resource`, `Location`, `EVStation`, `WaterTank`, `Transaction`, `Prediction`, `Alert`, `ReGenCredit`, `Permit`, `DeliverySlot`, `Producer`, `Consumer`.
  - **17 Edge Types:** `PRODUCES`, `CONSUMES`, `STORES`, `LOCATED_AT`, `OWNS`, `SUPPLIES`, `REQUIRES`, `CONNECTED_TO`, `GENERATES`, `PREDICTS`, `MATCHED_WITH`, `TRANSFERRED_TO`, `EARNS`, `REDUCES`, `HAS_DEVICE`, `HAS_ALERT`, `DEPENDS_ON`.

### 7.7 3D Digital Twin & Command Center UI
- **Command Center (`src/components/command-center/CommandCenter.tsx`):**
  - Top bar with live WebSocket indicator, active `operatingMode` badge, and red **⚠ Emergency Stop** button.
  - Status bar displaying `Autonomy` percentage/mode and `systemHealth` pills (`backend`, `mlService`, `blockchain`, `mqtt`, `knowledgeGraph`, `aiAgent`).
  - 8-card `KPICards` grid (Energy Supply, Water Supply, Energy Demand, Water Demand, Active Exchanges, CO₂ Avoided, ReGenCredits, Network Utilization).
  - `ResourceFlowPanel` (animated active transfers), `AIDecisionPanel` (confidence bar + expandable selected/rejected reasoning by `traceId`), `AutonomyPanel` (radial gauge + weighted breakdown), `AlertsPanel` (severity badges + acknowledge), `SystemHealthPanel`, `ImpactPanel` (metrics + Recharts sparkline), and `DemoControlPanel` (8 scenario buttons + `RESET` + `1x–60x` speed slider).
- **3D Digital Twin (`src/components/digital-twin/`):**
  - Lazy-loaded React Three Fiber `<Canvas>` with `OrbitControls`, ground grid, `Building3D` entities (`solar`, `building`, `ev_station`, `battery`, `water_tank`, `hub`, `grid`), and animated `ResourceFlowLine` streams.
  - Reads `resourceState.digitalTwin` from Zustand (with an 8-entity, 4-flow default demo scene when backend entities array is empty) and provides a 2D fallback UI on `webglcontextlost`.

### 7.8 IoT, Hardware & Hardware-in-the-Loop
- **Hardware Abstraction (`contracts/v1/device.ts`):** `DeviceAdapter` interface (`getDeviceId`, `getTelemetry`, `sendCommand`, `getStatus`, `getSource`) implemented across `SimulationDeviceAdapter` and `ESP32DeviceAdapter`, supporting `SIMULATION`, `HARDWARE`, and `HYBRID` modes.
- **IoT Layer (Planned `server/src/iot/`):** MQTT client (`mqtt://localhost:1883`) with auto-reconnect and DEMO fallback, device registry, telemetry validation rejecting `STALE` (> 30s) and `INVALID` readings, and command flow (`Command → Schema validation → Safety validation → MQTT publish → 5s ACK timeout → Device status update`).
- **Physical SIH Model (Planned `hardware/`):** Low-voltage (5V/3.3V) ESP32 nodes (Energy Sensor w/ INA219, Water Flow Sensor, EV Load Simulator, Gateway Node) over WiFi + MQTT (~₹2,000–3,000 BOM).

### 7.9 Blockchain, ReGenCredits & DelFlow
- **Blockchain (Planned Tier C Credibility Layer):** Hardhat local testnet (`ReGenXExchange.sol`) recording **only `COMPLETED` resource transactions** (never raw telemetry), with local JSON ledger fallback when offline.
- **ReGenCredits (`contracts/v1/regen-credits.ts`):**
  - Deterministic `CREDIT_RATES`: `perKWh: 5`, `perLiter: 2`, `perKgCO2: 10`, `efficiencyBonus: 2`, `reliabilityBonus: 3`.
  - Integrated on the marketplace side with Firestore `regen_credits` (`5%` buyer reward, `10%` seller reward).
- **DelFlow Delivery Permits (`contracts/v1/transaction.ts`):** Lifecycle `PENDING → APPROVED → ACTIVE → COMPLETED` (or `REJECTED`), gating physical/simulated flow execution on `safetyCleared: true`.

### 7.10 Safety Policy Engine, Security & Human Override
- **`SafetyPolicyEngine` (`server/src/engine/safety.ts`):** Deterministic 10-point validation gate run before transfer execution (rejects entire action if **any** check fails):
  1. Emergency stop flag inactive (`!emergencyStopActive`)
  2. Match score threshold (`matchScore >= 50`)
  3. Transfer quantity bounds (`0 < quantity <= 100`)
  4. Producer device `ONLINE`
  5. Consumer device `ONLINE`
  6. Producer telemetry freshness (`< 30,000 ms`)
  7. Consumer telemetry freshness (`< 30,000 ms`)
  8. Device `maxCurrent` limit
  9. Device `maxTransferQuantity` limit
  10. Rate limit (`< 10 tx/min`)
- **Human Override Modes:** `AUTONOMOUS`, `SUPERVISED` (validates & queues for approval), `MANUAL` (autonomy loop inactive), `EMERGENCY_STOP` (halts simulation & all transfers).
- **Security Controls:** Secrets loaded from `.env` via `dotenv`, REST input validation, Firebase Auth, read-only AI agent tools, and planned `firestore.rules` + MQTT credentials.

---

## 8. The 23-Step Autonomous Execution Loop

Target end-to-end event-driven pipeline (bounded at max 10 decisions/min, timeout-protected, rate-limited, recoverable, and logged with `traceId`):

```text
 1. Sensor / Simulation Event (telemetry received)
 2. → Validate Telemetry (freshness < 30s, range, quality)
 3. → Update Resource State Engine
 4. → Detect Anomaly (Isolation Forest or Z-score threshold)
 5. → If anomaly: generate Alert, notify AI for investigation
 6. → Predict Future Demand (ML service or heuristic fallback)
 7. → Query Knowledge Graph (find nearby producers/consumers)
 8. → Find Candidate Matches (9-factor weighted scoring)
 9. → Optimize Allocation (greedy weighted assignment)
10. → Calculate Resource Valuation (dynamic pricing)
11. → Generate Decision (deterministic — NOT LLM)
12. → AI Explanation (LLM generates human-readable reason)
13. → Policy Validation (business rules, rate limits)
14. → Safety Validation (SafetyPolicyEngine — 10 checks)
15. → Human Override check (if SUPERVISED mode → wait for approval)
16. → Execute Transfer (start resource flow)
17. → Confirm Execution (wait for device ACK or simulation confirm)
18. → Record Transaction (Firestore + optional blockchain)
19. → Calculate Impact Metrics (energy, CO₂, savings)
20. → Issue ReGenCredits (deterministic calculation)
21. → Update Digital Twin (push state via WebSocket)
22. → Broadcast Dashboard State (Socket.IO → Zustand → React)
23. → Log Decision Trace (traceId for full audit trail)
```

---

## 9. SIH Demo Scenarios & Judge Walkthrough

### 9.1 Eight Interactive Demo Scenarios

| Scenario ID | UI Label | Triggered Behavior |
|---|---|---|
| `SOLAR_SURPLUS` | ⚡ Solar Surplus | `solarGeneration *= 2.0`, `electricityDemand *= 0.6` — tests surplus matching & distribution |
| `EV_DEMAND_SPIKE` | 🔌 EV Spike | `electricityDemand += 7.2` (3 EVs @ 2.4 kW) — tests autonomous high-urgency matching |
| `WATER_LEAK` | 💧 Water Leak | `waterDemand *= 5.0` — triggers anomaly/error alert + emergency response |
| `SOLAR_FAILURE` | ☁️ Solar Fail | `solarGeneration = 0` — tests grid/battery fallback under cloud blackout |
| `GRID_PEAK` | 🔋 Grid Peak | `electricityDemand *= 1.8` (3x grid price in spec) — tests demand response |
| `MULTI_RESOURCE` | 🌐 Multi-Res | Combined electricity + water optimization alert & multi-resource state |
| `CASCADE_FAILURE` | 🚨 Cascade | `solarGeneration *= 0.4`, EV spike (`+7.2 kW` after `t > 5`), battery capped at `4 kWh`, water `3x` after `t > 15` |
| `FULL_AUTONOMOUS_DEMO` / `FULL_AUTONOMOUS` | 🤖 Auto Demo | Scripted surplus phase (`t < 30`: `2x` solar, `0.7x` demand) → EV arrival phase (`t < 60`: `+4.8 kW` demand) |

*(Note: In `DemoControlPanel.tsx`, the Auto Demo button emits `'FULL_AUTONOMOUS'` while `simulation.ts` checks `'FULL_AUTONOMOUS_DEMO'`.)*

### 9.2 14-Step SIH Judge Walkthrough (~4 Minutes)

1. Open **Command Center** → Autonomy Score ~94%, green service pills, live KPI cards.
2. Inspect **Digital Twin** → Peaceful smart city with glowing solar panels and moderate load.
3. Click **SOLAR SURPLUS** → Solar generation ramps 2x on House A.
4. **State Engine** detects surplus → Energy Supply KPI updates and surplus state appears.
5. **ML Engine** predicts EV demand → e.g. `EV Station B — 2.4 kW in 30 min (93% confidence)`.
6. **Knowledge Graph** identifies 3 eligible consumers within 2 km.
7. **Optimizer** ranks candidates: `EV Station B (94%)`, `House C (81%)`, `Building D (67%)`.
8. **AI Explains** decision → `"House A has 3.1 kW surplus... EV Station B distance 0.8 km, 96% efficiency; rejected House C (lower urgency), Building D (12% transfer loss)"`.
9. **Safety Engine** passes 10/10 checks.
10. **Transfer executes** → Particle stream flows `House A → EV Station B` (`ACTIVE`).
11. **Blockchain** records completed tx hash & block number.
12. **Credits & Impact** update → `+12 ReGenCredits`, `2.4 kWh` exchanged, `1.2 kg CO₂` avoided, `₹18` saved.
13. **Transfer completes** → Status transitions to `COMPLETED`.
14. **Impact Dashboard** shows cumulative energy, CO₂, savings, utilization, and leaderboard.

### 9.3 Cascade Failure Stress Test Narrative
Demonstrates intelligent handling of **scarcity** (40% grid drop, +300% EV spike, 60% solar drop, 20% battery, critical water irrigation):
- **Priority 1 (ALLOCATED):** Water pump (`CRITICAL`) powered by remaining solar (`0.8 kW`).
- **Priority 2 (ALLOCATED):** EV Station A (`HIGH`) partial charge from battery down to safe reserve.
- **Priority 3 (DEFERRED):** EV Station B (`MEDIUM`) deferred 30 minutes until solar recovers.
- **Priority 4 (REJECTED):** EV Station C rejected; Safety blocks battery discharge below 10% reserve.

---

## 10. Shared Data Contracts (`contracts/v1`, v1.1)

All shared types live in `contracts/v1/` (aliased as `@contracts` in `vite.config.ts` and imported directly by `server/`). `CONTRACT_VERSION = '1.1'`.

### 10.1 Resource, Producer & Consumer (`contracts/v1/resource.ts`)
- `ResourceType`: `'ELECTRICITY' | 'WATER' | 'THERMAL' | 'WASTE'`
- `ResourceStatus`: `'AVAILABLE' | 'RESERVED' | 'IN_TRANSFER' | 'DEPLETED' | 'ERROR'`
- `RESOURCE_UNITS`: `{ ELECTRICITY: 'kWh', WATER: 'L', THERMAL: 'kWh', WASTE: 'kg' }`
- `UrgencyLevel`: `'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL'`
- `Resource`: `{ id, type, unit, producerId, consumerId, quantity, availableQuantity, demand, location: GeoLocation, timestamp, quality, confidence, price, carbonImpact, status }`
- `Producer`: `{ id, name, type, resourceTypes, currentProduction, historicalProduction, predictedProduction, availableSurplus, location, deviceIds, status: ProducerStatus, reliability }`
- `Consumer`: `{ id, name, type, acceptableResourceTypes, currentDemand, predictedDemand, urgency, location, maxCapacity, currentAllocation, deviceIds, status: ConsumerStatus }`

### 10.2 Device, Telemetry, Command & Hardware Abstraction (`contracts/v1/device.ts`)
- `DeviceType`: `'ENERGY_METER' | 'WATER_METER' | 'SOLAR_SENSOR' | 'BATTERY' | 'EV_CHARGER' | 'WATER_PUMP' | 'TEMPERATURE_SENSOR' | 'GATEWAY'`
- `DeviceStatus`: `'ONLINE' | 'OFFLINE' | 'ERROR' | 'MAINTENANCE'`
- `SafetyLimits`: `{ maxCurrent?, maxVoltage?, maxFlowRate?, maxTemperature?, maxTransferQuantity?, emergencyStopEnabled }`
- `Device`: `{ id, name, type, location, sensorTypes, status, lastSeen, firmwareVersion, capabilities, safetyLimits, ownerId }`
- `TelemetryPoint`: `{ deviceId, timestamp, metrics, quality: 'GOOD' | 'DEGRADED' | 'STALE' | 'INVALID', source: 'HARDWARE' | 'SIMULATION' }`
- `HardwareCommand`: `{ id, deviceId, command, value, unit, requestedBy, reason, safetyValidated, timestamp, status: 'PENDING' | 'SENT' | 'ACKNOWLEDGED' | 'FAILED' | 'REJECTED', acknowledgement? }`
- `DeviceAdapter`: `{ getDeviceId(), getTelemetry(), sendCommand(cmd): Promise<CommandAck>, getStatus(), getSource() }`

### 10.3 Prediction, Match & Transaction (`contracts/v1/prediction.ts`, `match.ts`, `transaction.ts`)
- `PredictionType`: `'ELECTRICITY_DEMAND' | 'WATER_DEMAND' | 'EV_DEMAND' | 'SOLAR_GENERATION' | 'ANOMALY'`
- `Prediction`: `{ id, type, targetId, predictedValue, confidence, timestamp, horizonMinutes, model, inputContext, isAnomaly?, anomalyScore? }`
- `MatchStatus`: `'PROPOSED' | 'ACCEPTED' | 'REJECTED' | 'EXECUTING' | 'COMPLETED' | 'FAILED'`
- `ResourceMatch`: `{ id, traceId, producerId, consumerId, resourceType, quantity, matchScore, reason, estimatedBenefit: { carbonAvoided, costSaving, gridReduction }, estimatedLoss, confidence, status, createdAt, expiresAt, aiDecisionId, rejectedAlternatives: [{ id, score, rejectionReason }] }`
- `TransactionStatus`: `'PENDING' | 'APPROVED' | 'ACTIVE' | 'COMPLETED' | 'FAILED' | 'CANCELLED'`
- `DelFlowStatus`: `'PENDING' | 'APPROVED' | 'ACTIVE' | 'COMPLETED' | 'REJECTED'`
- `ResourceTransaction`: `{ id, traceId, matchId, producerId, consumerId, resourceType, quantity, price, carbonImpact, status, createdAt, completedAt, blockchainTxHash, creditsIssued, deliveryWindow: { start, end }, safetyValidation: { passed, checks, rejectionReason } }`
- `DelFlow`: `{ id, transactionId, resourceType, amount, producerId, consumerId, deliveryWindow, status, permission: { grantedBy, grantedAt, safetyCleared } }`

### 10.4 AI Decision, Alert & ReGenCredits (`contracts/v1/ai-decision.ts`, `alert.ts`, `regen-credits.ts`)
- `AIDecisionType`: `'RESOURCE_MATCH' | 'ANOMALY_RESPONSE' | 'DEMAND_ADJUSTMENT' | 'EMERGENCY_ACTION' | 'OPTIMIZATION'`
- `AIDecisionStatus`: `'PROPOSED' | 'APPROVED' | 'REJECTED' | 'EXECUTED'`
- `AIDecision`: `{ id, traceId, type, timestamp, event, decision, reason, confidence, impact: { carbonAvoided, creditsGenerated, resourcesOptimized }, status, explanation: AIExplanation, matchId, transactionId }`
- `AIExplanation`: `{ inputs, predictions, candidates: CandidateOption[], selectedOption, rejectedAlternatives, expectedBenefit, safetyChecks }`
- `Alert`: `{ id, severity: 'INFO' | 'WARNING' | 'ERROR' | 'CRITICAL', category: 'DEVICE' | 'RESOURCE' | 'SAFETY' | 'ANOMALY' | 'SYSTEM', title, message, sourceId, timestamp, acknowledged, resolvedAt, metadata }`
- `ReGenCreditBalance` & `CreditTransaction`: `{ userId, balance, totalEarned, totalSpent, carbonOffset, updatedAt }` and `{ id, userId, amount, reason, resourceTransactionId, breakdown: { resourceExchanged, carbonImpact, efficiency, reliability }, timestamp }`, using `CREDIT_RATES`.

### 10.5 Impact, Autonomy, Digital Twin, Valuation, Graph & Master State
- `ImpactMetrics` (`impact.ts`): 12 metrics + `source: 'SIMULATION' | 'HARDWARE' | 'HYBRID'`.
- `AutonomyScore` (`autonomy.ts`): `{ overall, mode: OperatingMode, components: AutonomyScoreComponent[], lastUpdated }` + `AUTONOMY_WEIGHTS` + `modeFromScore()`.
- `DigitalTwinState` (`digital-twin.ts`): `{ entities: DigitalTwinEntity[], flows: ResourceFlow[], timestamp }`.
- `ResourceValuation` (`valuation.ts`): `{ resourceType, basePrice, scarcityMultiplier, urgencyPremium, distanceDiscount, timeOfDayFactor, carbonPremium, finalValue, gridReferencePrice, estimatedSavings, regenCreditsEarned, timestamp }`.
- `KnowledgeGraphInterface` (`graph.ts`): `addNode`, `removeNode`, `addEdge`, `removeEdge`, `getNode`, `getNeighbors`, `findPath`, `query`.
- `ResourceState` (`resource-state.ts`): Master state snapshot combining all slices above (`operatingMode`, `supply`, `demand`, `activeMatches`, transactions, `devices`, `alerts`, `predictions`, `aiDecisions`, `regenCredits`, `systemHealth`, `simulationState`, `impactMetrics`, `autonomyScore`, `digitalTwin`).

---

## 11. API, WebSocket & MQTT Specifications

### 11.1 Backend REST API (Implemented in `server/src/routes/`)

| Method & Path | Implemented Handler Behavior |
|---|---|
| `GET /` | Service banner `{ service: 'ReGenX Backend', version: '2.0', status: 'ONLINE' }` |
| `GET /api/health` | Returns `{ backend: 'ONLINE', timestamp, systemHealth, operatingMode, simulationStatus }` |
| `GET /api/resources` | Returns `devices` array |
| `GET /api/resources/supply` | Returns `supply` map (`Record<ResourceType, number>`) |
| `GET /api/resources/demand` | Returns `demand` map (`Record<ResourceType, number>`) |
| `GET /api/matches` | Returns `activeMatches` |
| `GET /api/transactions` | Returns concatenated `[...pendingTransactions, ...activeTransfers, ...completedTransactions]` |
| `GET /api/impact` | Returns `impactMetrics` |
| `GET /api/autonomy` | Returns `autonomyScore` |
| `POST /api/autonomy/mode` | Validates & sets `operatingMode` (`AUTONOMOUS \| SUPERVISED \| MANUAL \| EMERGENCY_STOP`) |
| `POST /api/simulation/start\|stop\|pause\|reset` | Controls `simulationEngine` and returns `SimulationState` |
| `POST /api/simulation/speed` | Updates `speed` in `SimulationState` |
| `POST /api/simulation/scenario/:id` | Activates scenario by ID |
| `POST /api/ai/query` | Stub (`MockDemoAdapter`) echoing query + latest 5 decisions |
| `GET /api/ai/decisions` | Returns `aiDecisions` |
| `GET /api/alerts` | Returns `alerts` |
| `PATCH /api/alerts/:id/acknowledge` | Returns alert marked `{ acknowledged: true }` |
| `GET /api/trace` & `GET /api/trace/:traceId` | Returns full decision trace log or specific trace entry |
| `POST /api/emergency-stop` | Activates `safetyEngine.activateEmergencyStop()` + sets `EMERGENCY_STOP` |

**Additional Target Endpoints in Master Plan (`SHARED_CONTRACTS.md` + `FINAL_IMPLEMENTATION_PLAN.md`):**
- `GET /api/resources/:id`, `GET /api/predictions`, `GET /api/predictions/:targetId`, `POST /api/predictions/request`, `GET/POST /api/matches/:id`, `POST /api/transactions`, `PATCH /api/transactions/:id/status`, `GET/POST/PATCH /api/devices/*`, `POST /api/devices/:id/command`, `GET/POST /api/graph/*`, `GET /api/ai/decisions/:id`, `GET /api/simulation/scenarios`, `GET /api/credits/:userId`, `GET /api/credits/leaderboard`, `GET /api/valuation/:resourceType`, `POST /api/city/generate`.

### 11.2 Python FastAPI ML Service Endpoints (`ml/main.py` on `:8000`)

| Method & Path | Purpose |
|---|---|
| `GET /` | Root status `{ service: "ReGenX ML Service", version: "2.0", status: "ONLINE" }` |
| `GET /health` | Health & model readiness (`demand_electricity_model`, `demand_water_model`, `solar_model`, `anomaly_detector`) |
| `POST /predict/demand` | Inputs: `resource_type`, `hour`, `temperature`, `cloud_cover`, `day_of_week`, `historical_demand[]` → `predicted_value`, `confidence`, `model`, `horizon_minutes` |
| `POST /predict/solar` | Inputs: `hour`, `cloud_cover`, `temperature`, `panel_capacity_kw` → `predicted_generation`, `confidence`, `model` |
| `POST /detect/anomaly` | Inputs: `device_id`, `metric`, `value`, `historical_values[]` → `is_anomaly`, `anomaly_score`, `confidence`, `explanation` |
| `GET /models/status` | Algorithm metadata, R² scores (`0.945` elec, `0.928` water), sample counts (`720`), `last_trained` |
| `POST /train` | Returns HTTP `202 Accepted` after triggering heuristic model retraining |

### 11.3 WebSocket Events (Socket.IO on `:3001`)

- **Currently Active Server → Client:** `resource:state:update` (broadcast on every `ResourceStateEngine` mutation and on initial `connection`), `ai:response` (reply to `ai:query`).
- **Currently Active Client → Server:** `simulation:start`, `simulation:stop`, `simulation:pause`, `simulation:reset`, `simulation:speed`, `simulation:scenario`, `emergency:stop`, `emergency:resume`, `ai:query`.
- **Additional Target Events in Master Plan:** Server→Client `resource:match:new`, `resource:transaction:update`, `prediction:new`, `alert:new`, `ai:decision:new`, `device:status:change`, `simulation:state:update`, `blockchain:tx:confirmed`, `credits:update`, `impact:update`, `autonomy:update`, `mode:change`, `trace:new`; Client→Server `device:command`.

### 11.4 MQTT Topic Structure (Planned IoT Layer)

```text
regenx/devices/{deviceId}/telemetry    → TelemetryPoint (JSON)
regenx/devices/{deviceId}/status       → { status: DeviceStatus, timestamp }
regenx/devices/{deviceId}/command      → HardwareCommand (JSON)
regenx/devices/{deviceId}/ack          → { commandId, success, message, timestamp }
regenx/system/alerts                   → Alert (JSON)
regenx/system/state                    → ResourceState summary (JSON)
```

---

## 12. Frontend Architecture, Firebase Data Model & Technical Debt Audit

### 12.1 Cloud Firestore Collections

| Collection | Key Fields | Usage |
|---|---|---|
| `profiles` | `id`, `email`, `full_name`, `organization`, `resource_type` | Created on `signUp` |
| `regen_credits` | `user_id`, `balance`, `total_earned`, `total_spent`, `updated_at` | Initialized on `signUp`; updated on marketplace trades |
| `bills` | `user_id`, `bill_type`, `amount`, `status`, `units_consumed` | Utility bills (auto-seeded) |
| `marketplace_listings` | `owner_id`, `resource_type`, `listing_type`, `quantity`, `price`, `lat/lng`, `is_active` | P2P marketplace + Google Maps |
| `marketplace_transactions` | `listing_id`, `buyer_id`, `seller_id`, `amount`, `credits_earned`, `status` | Core P2P ledger |
| `marketplace_payments` | `user_id`, `transaction_id`, `listing_id`, `type`, `amount`, `credits_earned` | Displayed in Bills/Payments |
| `payments` | `user_id`, `bill_id`, `amount`, `payment_method`, `status` | Utility bill payments |
| `receipts` | `user_id`, `payment_id`, `payment_type`, `transaction_id`, `amount` | Metadata for jsPDF receipts |

### 12.2 Component Reuse Classification (from Architecture Audit)
- **Preserve High-Value:** `DashboardLayout.tsx`, `ui/*`, `ErrorBoundary.tsx`, `shared/FloatingShapes.tsx`, `shared/GridPattern.tsx`, `MarketplaceMap.tsx`, `PaymentModal.tsx`.
- **Keep As-Is (Marketing / Auth):** `HomePage.tsx`, `PlatformPage.tsx`, `AboutPage.tsx`, `LoginPage.tsx`, `JoinPage.tsx`, `LoadingScreen.tsx`, `sections/*`.
- **Modify / Connect to Live Engines:** `DashboardOverview.tsx` (currently still uses static mock data), `BillsPage.tsx`, `MarketplacePage.tsx`, `SettingsPage.tsx`.

### 12.3 Technical Debt Status
- ✅ **Resolved:** Nested `src/src/lib/` & `src/src/types/` directory flattened to `src/lib/` & `src/types/`; Command Center & Digital Twin lazy-loaded via `React.lazy`; Backend + WebSocket + Zustand store created.
- ⚠️ **Remaining:**
  - `App.tsx` still uses state-based routing instead of `react-router-dom`.
  - `tsconfig.json` still has `strict: false`.
  - No automated test suite (Vitest/pytest/Hardhat) yet.
  - No `firestore.rules` security rules file yet.
  - `DashboardOverview.tsx` still displays mock data; Settings toggles are local state only.
  - Legacy `src/DEMO_USERS_SCRIPT.sql` (Supabase artifact) still present.

---

## 13. Multi-Agent Architecture & Wave Execution Plan

The Master Plan organizes development across **12 specialized agents** with exclusive file ownership to prevent merge conflicts:

| # | Agent | Primary Ownership | Wave |
|---|---|---|---|
| **M** | Master Orchestrator | `docs/`, `contracts/v1/`, `src/App.tsx`, `src/store/`, `src/hooks/`, `DashboardLayout.tsx` | All |
| **1** | Backend + Resource Engine | `server/src/engine/` (core), `server/src/routes/`, `server/src/websocket/` | 0+1 |
| **2** | Frontend + Command Center | `src/components/command-center/`, `knowledge-graph/`, `blockchain/` | 1 |
| **3** | Digital Twin | `src/components/digital-twin/` | 1 |
| **4** | Simulation + Scale Engine | `server/src/engine/simulation.ts`, `city-generator.ts`, `server/scenarios/` | 1 |
| **5** | ML Service | `ml/` | 1 |
| **6** | AI + Knowledge Graph | `server/src/ai/`, `server/src/graph/` | 1 |
| **7** | IoT + Physical Hardware | `server/src/iot/`, `hardware/` | 1+3 |
| **8** | Blockchain + ReGenCredits | `blockchain/`, `server/src/blockchain/`, `server/src/engine/regen-credits.ts` | 1 |
| **9** | Safety + Security | `server/src/engine/safety.ts`, `docs/SECURITY.md` | 1 |
| **10** | QA + Integration | `tests/` | 2+5 |
| **11** | SIH Demo + Impact | Demo UI components, demo docs | 4 |

### Wave Roadmap
- **Wave 0 (Foundation):** Contracts v1.1, Express + Socket.IO scaffold, Zustand store, WebSocket hook, flatten `src/src/`. *(Core pieces completed)*
- **Wave 1 (Parallel Core):** Independent module build against frozen contracts (`Backend`, `Command Center`, `Digital Twin`, `Simulation`, `ML`, `AI+KG`, `IoT+Hardware`, `Blockchain`, `Safety`). *(Core simulation, Command Center, Digital Twin, ML, and Safety completed)*
- **Wave 2 (Integration):** Wire ML, KG, Matcher, Optimizer, AI, Safety, Execution, Blockchain, Credits, Impact, and Digital Twin end-to-end.
- **Wave 3 (Hardware-in-the-Loop):** Connect ESP32 → MQTT → Backend (`SIMULATION`, `HARDWARE`, `HYBRID` modes).
- **Wave 4 (SIH Demo):** Polish 8 scenarios, 14-step demo flow, Cascade Failure constrained allocation, deterministic `RESET`.
- **Wave 5 (Final Hardening):** Automated test suite, bundle optimization, 3 consecutive flawless demo dry-runs, single-command `npm run regenx:demo` verification.

---

## 14. Testing, Observability, Performance, Failure Recovery & Roadmap

### 14.1 Testing Strategy & Observability
- **Test Layers:** Unit (server engines), Integration (REST + Socket.IO), Failure (service outage fallbacks), Contract (API responses vs `contracts/v1`), E2E (8 demo scenarios) using **Vitest**, **pytest**, and **Hardhat test**.
- **Observability:** Every autonomous decision carries a `traceId` stored in `ResourceStateEngine` (`getTrace` / `getAllTraces`, exposed via `/api/trace/:traceId`). Service readiness exposed via `/api/health`.

### 14.2 Performance Targets

| Metric | Target |
|---|---|
| Simulation tick | `< 50 ms` |
| WebSocket latency | `< 100 ms` |
| Matching engine | `< 200 ms` |
| ML prediction | `< 500 ms` |
| AI explanation | `< 3 s` (`MockDemoAdapter < 50 ms`) |
| Knowledge Graph query | `< 100 ms` |
| Digital Twin frame rate | `≥ 30 FPS` |
| Frontend bundle / Memory | `< 3 MB` / Frontend `< 256 MB`, Server `< 512 MB` |
| Scale capacity | Up to `1,000` virtual devices/buildings |

### 14.3 Failure Recovery Matrix

| Service | Failure Behavior | Automatic Fallback | Recovery |
|---|---|---|---|
| ML Service | Unavailable / timeout | Heuristic prediction | Auto-retry 30s |
| LLM Provider | Key missing / quota / down | `MockDemoAdapter` | Auto-retry 60s |
| Blockchain | RPC offline | Local JSON ledger | Auto-retry 60s |
| MQTT Broker | Disconnected | Simulation mode | Auto-reconnect 10s |
| Neo4j | Unavailable | `InMemoryGraphAdapter` | N/A |
| Firebase | Offline | Cached auth, queued writes | Auto-retry |
| 3D Renderer | WebGL slow / context lost | 2D Fallback UI / disable post-processing | Auto-detect |

### 14.4 Definition of Done & Verification Checklist
- [x] System runs without ML, LLM, Blockchain, MQTT, or Neo4j via deterministic/demo fallbacks
- [x] `DeviceAdapter` interface unifies hardware and simulation
- [x] AI cannot directly control hardware (gated by `SafetyPolicyEngine`)
- [x] Human can halt execution at any time (`EMERGENCY_STOP`)
- [x] Every autonomous decision includes `traceId` and structured `AIExplanation`
- [x] `VirtualCityGenerator` supports up to 1,000 buildings
- [ ] Full end-to-end wiring of ML + KG + Blockchain + MQTT + Vitest/pytest suite + 3 consecutive flawless demo runs

### 14.5 Post-SIH Production Roadmap
1. **Phase 1:** Production hardening (`firestore.rules`, auth boundaries, bundle optimization, monitoring)
2. **Phase 2:** Real ML training on historical utility datasets via `DataAdapter`
3. **Phase 3:** Neo4j production Knowledge Graph deployment
4. **Phase 4:** Polygon / Ethereum testnet smart contract deployment
5. **Phase 5:** Multi-city distributed backend scaling
6. **Phase 6:** Hardware-in-the-Loop field trials with community partners
7. **Phase 7:** Mobile companion app (React Native)
8. **Phase 8:** Government / DISCOM utility API integrations
9. **Phase 9:** Carbon credit marketplace integration
