import type GameState from '#lib/checkers/interfaces/GameState';
import type Piece from '#lib/checkers/interfaces/Piece';
import type Square from '#lib/checkers/interfaces/Square';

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

