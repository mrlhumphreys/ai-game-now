import type GameState from '#lib/chess/interfaces/GameState';
import type Square from '#lib/chess/interfaces/Square';
import type Piece from '#lib/chess/interfaces/Piece';

interface PieceWithContext {
  id: number;
  piece: Piece;
  square: Square | null;
}

const piecesWithContext = function(gameState: GameState): Array<PieceWithContext> {
  let pieces: Array<PieceWithContext> = [];

  gameState.squares.forEach((square: Square) => {
    if (square.piece !== null) {
      pieces.push({
        id: square.piece.id,
        piece: square.piece,
        square: square,
      });
    }
  });

  return pieces.sort((a, b) => {
    return a.piece.id - b.piece.id;
  });
};

export default piecesWithContext
