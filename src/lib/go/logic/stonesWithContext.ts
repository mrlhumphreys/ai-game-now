import type GameState from '#lib/go/interfaces/GameState';
import type Point from '#lib/go/interfaces/Point';
import type Stone from '#lib/go/interfaces/Stone';

interface StoneWithContext {
  id: number;
  stone: Stone;
  point: Point
}

const stonesWithContext = function(gameState: GameState): Array<StoneWithContext> {
  let stones: Array<StoneWithContext> = [];

  gameState.points.forEach((point: Point) => {
    if (point.stone !== null) {
      stones.push({
        id: point.stone.id,
        stone: point.stone,
        point: point,
      });
    }
  });

  return stones.sort((a, b) => {
    return a.id - b.id;
  });
};

export default stonesWithContext

