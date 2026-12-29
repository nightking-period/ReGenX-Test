// src/hooks/useSocket.ts
// Socket.IO client hook — connects to backend, feeds Zustand store
// Uses a module-level singleton so only ONE connection is ever created.

import { useEffect, useRef } from 'react';
import { io, type Socket } from 'socket.io-client';
import { useResourceStore } from '../store/resourceStore';
import type { ResourceState } from '../../contracts/v1/resource-state';

const BACKEND_URL = import.meta.env.VITE_BACKEND_URL || 'http://localhost:3001';

// ── Singleton socket ──────────────────────────────────────────────────────────
let _socket: Socket | null = null;
let _initialized = false;

function getSocket(): Socket {
  if (!_socket) {
    _socket = io(BACKEND_URL, {
      transports: ['websocket', 'polling'],
      reconnectionDelay: 1000,
      reconnectionAttempts: 10,
    });
  }
  return _socket;
}

// ── Public emit helper (callable outside React) ───────────────────────────────
export function socketEmit(event: string, data?: unknown): void {
  getSocket().emit(event, data);
}

// ── React hook — initialise listeners (safe to call multiple times) ───────────
export function useSocket() {
  const { setResourceState, setConnected, setConnectionError } = useResourceStore();
  const listenersAttached = useRef(false);

  useEffect(() => {
    if (_initialized) return; // Only attach listeners once
    _initialized = true;

    const socket = getSocket();

    socket.on('connect', () => {
      console.log('[Socket.IO] Connected to ReGenX backend');
      setConnected(true);
    });

    socket.on('disconnect', (reason) => {
      console.log('[Socket.IO] Disconnected:', reason);
      setConnected(false);
    });

    socket.on('connect_error', (err) => {
      console.warn('[Socket.IO] Connection error:', err.message);
      setConnectionError(err.message);
      setConnected(false);
    });

    socket.on('resource:state:update', (state: ResourceState) => {
      setResourceState(state);
    });

    // If already connected when this runs, update state
    if (socket.connected) {
      setConnected(true);
    }

    // NOTE: we do NOT disconnect on unmount — the singleton lives for the app lifetime
  }, []);

  return {
    emit: socketEmit,
    socket: _socket,
    isConnected: _socket?.connected ?? false,
  };
}
