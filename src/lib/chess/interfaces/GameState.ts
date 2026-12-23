import type CastleMove from '#lib/chess/interfaces/CastleMove';
import type Square from '#lib/chess/interfaces/Square';

interface GameState {
  currentPlayerNumber: number;
  squares: Array<Square>;
  castleMoves: Array<CastleMove>;
  enPassantTarget: string | null;
  halfmove: number;
  fullmove: number;
}

export type { GameState as default };

