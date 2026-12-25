import { CORE_PATTERNS } from './patternsCore';
import { SPATIAL_PATTERNS } from './patternsSpatial';
import type { MotionPattern } from '../types/pattern';

export const PATTERNS: MotionPattern[] = [...CORE_PATTERNS, ...SPATIAL_PATTERNS];

export const PATTERN_MAP: Record<string, MotionPattern> = Object.fromEntries(
  PATTERNS.map((p) => [p.id, p])
);
