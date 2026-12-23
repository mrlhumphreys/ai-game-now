import type Square from '#lib/international_draughts/interfaces/Square';

interface GameState {
  currentPlayerNumber: number;
  squares: Array<Square>;
}

export type { GameState as default };

