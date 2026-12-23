import type Piece from '#lib/international_draughts/interfaces/Piece';
import type Point from '#lib/international_draughts/interfaces/Point';
import type Square from '#lib/international_draughts/interfaces/Square';

import deepClone from '#lib/utils/deepClone';

import {
  deselect as pieceDeselect,
  promote as piecePromote,
  select as pieceSelect
} from '#lib/international_draughts/logic/piece';

import { 
  allPossibleJumps,
  between,
  movePiece,
  occupiedByOpponentOf as squareSetOccupiedByOpponentOf,
  occupiedByPlayer as squareSetOccupiedByPlayer, 
  potentialMoveDestinations,
  potentialJumpDestinations,
  unoccupied as squareSetUnoccupied
} from '#lib/international_draughts/logic/squareSet';

export const occupied = function(square: Square): boolean {
  return square.piece !== null;
};

export const unoccupied = function(square: Square): boolean {
  return square.piece === null;
};

export const occupiedByPlayer = function(square: Square, playerNumber: number): boolean {
  if (square.piece === null) {
    return false;
  } else {
    return square.piece.playerNumber === playerNumber;
  }
};

export const occupiedByOpponentOf = function(square: Square, playerNumber: number): boolean {
  if (square.piece === null) {
    return false;
  } else {
    return square.piece.playerNumber !== playerNumber;
  }
};

export const point = function(square: Square): Point {
  return { x: square.x, y: square.y };
};

export const player = function(square: Square): number | null {
  if (square.piece === null) {
    return null;
  } else {
    return square.piece.playerNumber;
  }
};

export const selectable = function(square: Square, squares: Array<Square>): boolean {
  if (square.piece !== null) {
    let playerSquares = squareSetOccupiedByPlayer(squares, square.piece.playerNumber);
    let allPossibleJumpSquares = allPossibleJumps(playerSquares, squares);
    if (allPossibleJumpSquares.length > 0) {
      let possibleJumpSquares = possibleJumpsMostCaptures(square, square.piece, squares);
      return possibleJumpSquares.length > 0;
    } else {
      return possibleMoves(square, square.piece, squares).length > 0;
    }
  } else {
    return false;
  }
};

export const actionable = function(square: Square, piece: Piece, to: Square, squares: Array<Square>): boolean {
  let noPossibleJumps = possibleJumpsMostCaptures(square, piece, squares).length === 0;
  let canMoveToTo = possibleMoves(square, piece, squares).map((s) => { return s.id; }).includes(to.id);
  let canJumpToTo = possibleJumpsMostCaptures(square, piece, squares).map((s) => { return s.id; }).includes(to.id);
  return (noPossibleJumps && canMoveToTo) || canJumpToTo;
};

// possible jumps that result in the most captures 
export const possibleJumpsMostCaptures = function(square: Square, piece: Piece, squares: Array<Square>): Array<Square> {
  let destinationSquares = potentialJumpDestinations(squares, piece, square);

  let jumps: Array<[Square, Square]> = [];
  squareSetUnoccupied(destinationSquares).forEach(function(to: Square) {
    let betweenSquares = between(squares, square, to);
    let occupiedByOpponent = squareSetOccupiedByOpponentOf(betweenSquares, piece.playerNumber);
    let occupiedByPlayer = squareSetOccupiedByPlayer(betweenSquares, piece.playerNumber);
    if (occupiedByPlayer.length === 0 && occupiedByOpponent.length === 1 && occupiedByOpponent[0] !== undefined) {
      jumps.push([occupiedByOpponent[0], to]);
    }
  });

  if (jumps.length > 0) {
    // find depth of each jump
    let jumpDepths: Array<[Square, Square, number]> = jumps.map(function(jump: [Square, Square]) {
      let newSquares = deepClone(squares);
      let to = jump[1];
      let capture = jump[0];

      // perform move on to
      movePiece(newSquares, square.id, to.id, capture.id);

      // return depth of jump
      let depth = jumpDepth(to, piece, newSquares, 0);
      return [capture, to, depth];
    });

    // find max depth of jump
    let depths = jumpDepths.map(function(jumpDepth: [Square, Square, number]) { return jumpDepth[2]; });
    let maxDepth = Math.max(...depths);

    // return jumps that match max jump depth
    return jumpDepths.filter(function(jumpDepth: [Square, Square, number]) { 
      return jumpDepth[2] === maxDepth; 
    }).map(function(jumpDepth: [Square, Square, number]) {
      return jumpDepth[1]; 
    });
  } else {
    // no jumps, return empty
    return [];
  }
};

export const possibleJumps = function(square: Square, piece: Piece, squares: Array<Square>): Array<Square> {
  let destinationSquares = potentialJumpDestinations(squares, piece, square);

  let jumps: Array<Square> = [];

  squareSetUnoccupied(destinationSquares).forEach(function(to: Square) {
    let betweenSquares = between(squares, square, to);
    let occupiedByOpponent = squareSetOccupiedByOpponentOf(betweenSquares, piece.playerNumber);
    let occupiedByPlayer = squareSetOccupiedByPlayer(betweenSquares, piece.playerNumber);
    if (occupiedByPlayer.length === 0 && occupiedByOpponent.length === 1 && occupiedByOpponent[0] !== undefined) {
      jumps.push(to);
    }
  });

  return jumps;
};

export const jumpDepth = function(square: Square, piece: Piece, squares: Array<Square>, depth: number = 0): number {
  // find tos
  let destinationSquares = potentialJumpDestinations(squares, piece, square);

  let jumps: Array<[Square, Square]> = [];
  squareSetUnoccupied(destinationSquares).forEach(function(to: Square) {
    let occupied = squareSetOccupiedByOpponentOf(between(squares, square, to), piece.playerNumber);
    if (occupied.length === 1 && occupied[0] !== undefined) {
      jumps.push([occupied[0], to]);
    }
  });

  if (jumps.length > 0) {
    let jumpDepths = jumps.map(function(jump: [Square, Square]) {
      let newSquares = deepClone(squares); 
      let to = jump[1];
      let capture = jump[0];

      // perform move on to
      movePiece(newSquares, square.id, to.id, capture.id);

      // find depth of each tos
      return jumpDepth(to, piece, newSquares, depth+1);
    });
    return Math.max(...jumpDepths);
  } else {
    return depth;
  }
};

export const possibleMoves = function(square: Square, piece: Piece, squares: Array<Square>): Array<Square> {
  let destinationSquares = potentialMoveDestinations(squares, piece, square);
  let unoccupiedSquares = squareSetUnoccupied(destinationSquares);
  return unoccupiedSquares.filter((destination) => {
    let betweenSquares = between(squares, square, destination);
    return betweenSquares.every((between) => { return unoccupied(between); });
  });
};

export const lastRankForPlayer = function(square: Square, playerNumber: number): boolean {
  return (playerNumber === 1 && square.y === 0) || (playerNumber === 2 && square.y === 9);
};

export const select = function(square: Square): boolean {
  if (square.piece !== null) {
    return pieceSelect(square.piece);
  } else {
    return false;
  }
};

export const deselect = function(square: Square): boolean {
  if (square.piece !== null) {
    return pieceDeselect(square.piece);
  } else {
    return false;
  }
};

export const mark = function(square: Square): boolean {
  square.marked = true;
  return true;
};

export const unmark = function(square: Square): boolean {
  square.marked = false;
  return true;
};

export const promote = function(square: Square): boolean {
  if (square.piece !== null) {
    return piecePromote(square.piece);
  } else {
    return false;
  }
};

