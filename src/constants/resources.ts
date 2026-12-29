import { Droplet, Zap, Flame, Recycle } from 'lucide-react';
import type { FC } from 'react';

export type ResourceType = 'water' | 'electricity' | 'heat' | 'waste';

/**
 * Maps each resource type to its Lucide icon component.
 * Single source of truth — import from here instead of redefining per file.
 */
export const RESOURCE_ICONS: Record<ResourceType, FC<{ className?: string }>> = {
  water: Droplet,
  electricity: Zap,
  heat: Flame,
  waste: Recycle,
};

/**
 * Maps each resource type to its Tailwind gradient class string.
 */
export const RESOURCE_COLORS: Record<ResourceType, string> = {
  water: 'from-blue-400 to-blue-600',
  electricity: 'from-yellow-400 to-amber-500',
  heat: 'from-orange-400 to-red-500',
  waste: 'from-green-400 to-emerald-600',
};

/**
 * Human-readable display labels for each resource type.
 */
export const RESOURCE_LABELS: Record<ResourceType, string> = {
  water: 'Water',
  electricity: 'Electricity',
  heat: 'Heat',
  waste: 'Waste',
};
