import type Hand from '#lib/shogi/interfaces/Hand';
import type Square from '#lib/shogi/interfaces/Square';

interface GameState {
  currentPlayerNumber: number;
  squares: Array<Square>;
  hands: Array<Hand>;
}

export type { GameState as default };

