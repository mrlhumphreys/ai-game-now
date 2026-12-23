import type Action from '#lib/international_draughts/interfaces/Action';
import type GameState from '#lib/international_draughts/interfaces/GameState';
import type Player from '#lib/international_draughts/interfaces/Player';

interface Match {
  id: number;
  gameState: GameState;
  players: Array<Player>;
  winner: number | null;
  currentMoveFromId: number | null;
  currentMoveCaptureIds: Array<number>;
  currentMoveToIds: Array<number>;
  lastAction: Action | null;
  notification: string;
}

export type { Match as default };

