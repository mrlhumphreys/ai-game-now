import type Move from '#lib/go/interfaces/Move';

const goMoveParser = function(move: string): Move {
  return { pointId: move.trim() };
};

export default goMoveParser

