import type { Breakpoint } from '../hooks/useBreakpoint.ts';

/** Geometria de uma posição ("slot") da composição, em % da área do hero. */
export interface Slot {
  left: number;
  top: number;
  width: number;
  height: number;
  opacity: number;
  z: number;
}

/** Slots indexados pela distância até o centro: -3 … 3 */
export type Layout = Record<number, Slot>;

const hidden = (left: number, top: number, width: number, height: number): Slot => ({ left, top, width, height, opacity: 0, z: 0 });

export const LAYOUTS: Record<Breakpoint, Layout> = {
  // medidas tiradas da referência (735 × 430)
  desktop: {
    0: { left: 33.5, top: 15.1, width: 33.7, height: 72.8, opacity: 1, z: 30 },
    [-1]: { left: 17.1, top: 25.1, width: 26, height: 52.8, opacity: 1, z: 10 },
    1: { left: 57.4, top: 25.1, width: 26, height: 52.8, opacity: 1, z: 10 },
    [-2]: { left: 4.5, top: 42.6, width: 15.6, height: 18.4, opacity: 1, z: 20 },
    2: { left: 79.9, top: 42.6, width: 15.6, height: 18.4, opacity: 1, z: 20 },
    [-3]: hidden(-18, 46, 12, 14),
    3: hidden(106, 46, 12, 14),
  },
  tablet: {
    0: { left: 25, top: 16, width: 50, height: 64, opacity: 1, z: 30 },
    [-1]: { left: 5, top: 26, width: 32, height: 44, opacity: 1, z: 10 },
    1: { left: 63, top: 26, width: 32, height: 44, opacity: 1, z: 10 },
    [-2]: hidden(-34, 32, 28, 32),
    2: hidden(106, 32, 28, 32),
    [-3]: hidden(-34, 32, 28, 32),
    3: hidden(106, 32, 28, 32),
  },
  mobile: {
    0: { left: 11, top: 17, width: 78, height: 56, opacity: 1, z: 30 },
    [-1]: { left: -30, top: 27, width: 44, height: 36, opacity: 1, z: 10 },
    1: { left: 86, top: 27, width: 44, height: 36, opacity: 1, z: 10 },
    [-2]: hidden(-60, 30, 44, 30),
    2: hidden(116, 30, 44, 30),
    [-3]: hidden(-60, 30, 44, 30),
    3: hidden(116, 30, 44, 30),
  },
};

/** Distância circular do slide `i` até o slide atual, limitada a ±3. */
export function offsetOf(i: number, current: number, total: number) {
  let d = i - current;
  const half = Math.floor(total / 2);
  if (d > half) d -= total;
  if (d < -half) d += total;
  return Math.max(-3, Math.min(3, d));
}

/** Direção mais curta para ir de `from` até `to` (1 = próximo, -1 = anterior). */
export function directionOf(from: number, to: number, total: number): 1 | -1 {
  const d = offsetOf(to, from, total);
  return d >= 0 ? 1 : -1;
}

export const wrap = (i: number, total: number) => ((i % total) + total) % total;

export const slotStyle = (s: Slot) => ({
  left: `${s.left}%`,
  top: `${s.top}%`,
  width: `${s.width}%`,
  height: `${s.height}%`,
  opacity: s.opacity,
  zIndex: s.z,
});