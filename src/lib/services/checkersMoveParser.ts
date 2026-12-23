const checkersMoveParser = function(move: string): Array<number> {
  return move.split(/-|x/).map(function(e) { return parseInt(e); });
}

export default checkersMoveParser

