import type Move from '#lib/international_draughts/interfaces/Move';

const internationalDraughtsMoveParser = function(move: string): Move {
  let legs = move.split(/-|x/).map(function(e) { return parseInt(e); });
  if (move.match(/x/) !== null) {
    return {
      kind: 'jump',
      legs: legs
    };
  } else {
    return {
      kind: 'move',
      legs: legs
    };
  }
}

export default internationalDraughtsMoveParser

