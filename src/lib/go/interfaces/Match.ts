import type Action from '#lib/go/interfaces/Action';
import type GameState from '#lib/go/interfaces/GameState';
import type Player from '#lib/go/interfaces/Player';

interface Match {
  id: number;
  gameState: GameState;
  players: Array<Player>;
  lastAction: Action | null;
  notification: string;
}

export type { Match as default };

