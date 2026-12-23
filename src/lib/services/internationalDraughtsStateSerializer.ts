import type GameState from '#lib/international_draughts/interfaces/GameState';
import type Square from '#lib/international_draughts/interfaces/Square';

const internationalDraughtsStateSerializer = function(state: GameState) {
  let player = state.currentPlayerNumber === 1 ? 'W' : 'B';

  let playerTwoPieces = state.squares.filter((s: Square) => {
    return s.piece !== null && s.piece.playerNumber === 2;
  }).sort((a: Square, b: Square) => {
    return a.id - b.id;
  }).map((s: Square) => {
    if (s.piece !== null && s.piece.king) {
      return `K${s.id}`;
    } else {
      return `${s.id}`;
    }
  }).join(',');

  let playerOnePieces = state.squares.filter((s: Square) => {
    return s.piece !== null && s.piece.playerNumber === 1;
  }).sort((a: Square, b: Square) => {
    return a.id - b.id;
  }).map((s: Square) => {
    if (s.piece !== null && s.piece.king) {
      return `K${s.id}`;
    } else {
      return `${s.id}`;
    }
  }).join(',');

  return `${player}:W${playerOnePieces}:B${playerTwoPieces}`;
}

export default internationalDraughtsStateSerializer

