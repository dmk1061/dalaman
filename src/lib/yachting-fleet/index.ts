import { MONOHULL_MODELS } from './monohulls';
import { MULTIHULL_GULET_MOTOR_MODELS } from './multihulls-gulets';
import type { FleetYachtModel } from './types';

export * from './types';
export * from './monohulls';
export * from './multihulls-gulets';

export const ALL_FLEET_MODELS: FleetYachtModel[] = [
  ...MONOHULL_MODELS,
  ...MULTIHULL_GULET_MOTOR_MODELS,
];
