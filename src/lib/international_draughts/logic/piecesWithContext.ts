import type GameState from '#lib/international_draughts/interfaces/GameState';
import type Piece from '#lib/international_draughts/interfaces/Piece';
import type Square from '#lib/international_draughts/interfaces/Square';

interface PieceWithContext {
  id: number;
  piece: Piece;
  context: string;
  square: Square | null;
}

const piecesWithContext = function(gameState: GameState): Array<PieceWithContext> {
  let pieces: Array<PieceWithContext> = [];

  gameState.squares.forEach((square: Square) => {
    if (square.piece !== null) {
      pieces.push({
        id: square.piece.id,
        piece: square.piece,
        context: 'square',
        square: square,
      });
    }
  });

  return pieces.sort((a, b) => {
    return a.piece.id - b.piece.id;
  });
};

export default piecesWithContext

