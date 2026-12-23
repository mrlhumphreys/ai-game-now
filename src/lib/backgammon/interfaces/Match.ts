import type Action from '#lib/backgammon/interfaces/Action';
import type GameState from '#lib/backgammon/interfaces/GameState';
import type Move from '#lib/backgammon/interfaces/Move';
import type Player from '#lib/backgammon/interfaces/Player';

interface Match {
  id: number;
  gameState: GameState;
  players: Array<Player>;
  winner: number | null;
  moveList: Array<Move>;
  lastAction: Action | null;
  notification: string;
}

export type { Match as default };

