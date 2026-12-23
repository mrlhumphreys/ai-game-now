import type Square from '#lib/international_draughts/interfaces/Square';

interface Leg {
  from: Square;
  capture: Square | undefined;
  to: Square;
}

export type { Leg as default };

