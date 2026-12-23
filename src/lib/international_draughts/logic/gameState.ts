import type GameState from '#lib/international_draughts/interfaces/GameState';
import type Square from '#lib/international_draughts/interfaces/Square';

import {
  lastRankForPlayer,
  mark,
  promote,
  select
} from '#lib/international_draughts/logic/square';

import {
  allMovesForPlayer,
  between,
  deselectSquares as squaresDeselectSquares,
  filterByIds,
  findById,
  selected,
  occupiedByPlayer,
  unmarkSquares as squareUnmarkSquares
} from '#lib/international_draughts/logic/squareSet';

export const selectedSquare = function(gameState: GameState): Square | undefined {
  return selected(gameState.squares);
};

export const winner = function(gameState: GameState): number | null {
  if (allMovesForPlayer(gameState.squares, 1).length === 0) {
    return 2;
  } else if (allMovesForPlayer(gameState.squares, 2).length === 0) {
    return 1;
  } else {
    return null;
  }
};

export const findSquareById = function(gameState: GameState, id: number): Square | undefined {
  return findById(gameState.squares, id);
};

export const filterSquaresByIds = function(gameState: GameState, ids: Array<number>): Array<Square> {
  return filterByIds(gameState.squares, ids);
};

export const findCaptureSquare = function(gameState: GameState, fromId: number, toId: number): Square | undefined {
  let from = findSquareById(gameState, fromId); 
  let to = findSquareById(gameState, toId);
  let playerNumber = opposingPlayerNumber(gameState);

  if (from !== undefined && to !== undefined) {
    let betweenOccupied = occupiedByPlayer(between(gameState.squares, from, to), playerNumber);
    if (betweenOccupied.length === 1) {
      return betweenOccupied[0];
    } else {
      return undefined;
    }
  } else {
    return undefined;
  }
};

export const playersTurn = function(gameState: GameState, playerNumber: number): boolean {
  return (gameState.currentPlayerNumber === playerNumber);
};

export const opposingPlayerNumber = function(gameState: GameState): number {
  if (gameState.currentPlayerNumber === 2) {
    return 1;
  } else {
    return 2;
  }
};

export const selectSquare = function(gameState: GameState, squareId: number): boolean {
  let square = findSquareById(gameState, squareId);
  if (square !== undefined) {
    return select(square);
  } else {
    return false;
  }
};

export const deselectSquares = function(gameState: GameState): boolean {
  return squaresDeselectSquares(gameState.squares);
};

export const markSquare = function(gameState: GameState, squareId: number): boolean {
  let square = findSquareById(gameState, squareId);
  if (square !== undefined) {
    return mark(square);
  } else {
    return false;
  }
};

export const unmarkSquares = function(gameState: GameState): boolean {
  return squareUnmarkSquares(gameState.squares);
};

export const move = function(gameState: GameState, fromId: number, toIds: Array<number>, captureIds: Array<number>): boolean {
  return movePieces(gameState, fromId, toIds, captureIds) && deselectSquares(gameState) && passTurn(gameState) && unmarkSquares(gameState);
};

export const movePieces = function(gameState: GameState, fromId: number, toIds: Array<number>, captureIds: Array<number>): boolean {
  let from = findSquareById(gameState, fromId); 
  let tos = filterSquaresByIds(gameState, toIds);
  let captures = filterSquaresByIds(gameState, captureIds);
  let last = tos.slice(-1)[0];

  if (from !== undefined && last !== undefined) {
    // move piece to destination
    last.piece = from.piece;
    from.piece = null;

    // remove captures
    captures.forEach(function(capture) {
      capture.piece = null;
    });

   // promote
    if (lastRankForPlayer(last, gameState.currentPlayerNumber)) {
      promote(last);
    }

    return true;
  } else {
    return false;
  }
};

export const passTurn = function(gameState: GameState): boolean {
  if (gameState.currentPlayerNumber === 1) {
    gameState.currentPlayerNumber = 2;
  } else {
    gameState.currentPlayerNumber = 1;
  }
  return true;
};

