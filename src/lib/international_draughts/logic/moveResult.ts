import type Leg from '#lib/international_draughts/interfaces/Leg';
import type Match from '#lib/international_draughts/interfaces/Match';
import type Player from '#lib/international_draughts/interfaces/Player';
import type Square from '#lib/international_draughts/interfaces/Square';

import deepClone from '#lib/utils/deepClone';
import eachCons from '#lib/utils/eachCons';

import {
  filterSquaresByIds,
  findSquareById,
  playersTurn,
  selectedSquare
} from '#lib/international_draughts/logic/gameState';

import { winner } from '#lib/international_draughts/logic/match';

import {
  actionable,
  possibleJumps,
  selectable
} from '#lib/international_draughts/logic/square';

import { 
  between,
  findCapture,
  movePiece,
  occupiedByOpponentOf
} from '#lib/international_draughts/logic/squareSet';

interface Result {
  name: string;
  message: string;
}

export const getMoveResult = function(match: Match, playerNumber: number, touchedSquareId: number): Result {
  if (gameOver(match)) {
    return { name: 'GameOver', message: 'Game is over.' };
  }

  if (notPlayersTurn(match, playerNumber)) {
    return { name: 'NotPlayersTurn', message: 'It is not your turn.' };
  }

  if (isSquareSelected(match)) {
    if (moveValid(match, touchedSquareId)) {
      if (moveComplete(match, touchedSquareId)) {
        return { name: 'MoveComplete', message: nextTurnMessage(match) };
      } else {
        return { name: 'MoveIncomplete', message: 'Piece can still jump.' };
      }
    } else {
      return { name: 'MoveInvalid', message: 'Move is invalid.' };
    }
  } else {
    if (emptySquare(match, touchedSquareId)) {
      return { name: 'EmptySquare', message: 'That square is empty.' };
    }

    if (notPlayersPiece(match, playerNumber, touchedSquareId)) {
      return { name: 'NotPlayersPiece', message: 'That piece is not yours.' };
    }

    if (movePossible(match, touchedSquareId)) {
      return { name: 'MovePossible', message: '' };
    } else {
      return { name: 'MoveImpossible', message: 'That piece cannot move.' };
    }
  }
};

export const gameOver = function(match: Match): boolean {
  return (winner(match) !== null);
};

export const notPlayersTurn = function(match: Match, playerNumber: number): boolean {
  return !playersTurn(match.gameState, playerNumber);
};

export const isSquareSelected = function(match: Match): boolean {
  return selectedSquare(match.gameState) !== undefined;
};

export const getTouchedSquare = function(match: Match, touchedSquareId: number): Square | undefined {
  return findSquareById(match.gameState, touchedSquareId);
};

export const movePossible = function(match: Match, touchedSquareId: number): boolean {
  let square = getTouchedSquare(match, touchedSquareId);
  if (square !== undefined) {
    return selectable(square, match.gameState.squares);
  } else {
    return false;
  }
};

export const notPlayersPiece = function(match: Match, playerNumber: number, touchedSquareId: number): boolean {
  let square = getTouchedSquare(match, touchedSquareId);
  if (square !== undefined && square.piece !== null) {
    return square.piece.playerNumber !== playerNumber;
  } else {
    return false;
  }
};

export const emptySquare = function(match: Match, touchedSquareId: number): boolean {
  let square = getTouchedSquare(match, touchedSquareId);
  if (square !== undefined) {
    return (square.piece === null);
  } else {
    return true;
  }
};

export const moveComplete = function(match: Match, touchedSquareId: number): boolean {
  let fromSquare = getFrom(match);
  let touchedSquare = getTouchedSquare(match, touchedSquareId);
  if (fromSquare !== undefined && fromSquare.piece !== null && touchedSquare !== undefined) {
    // if capture see if jump continues 
    // if flying king jump without capture, return true
    // if piece jump without capture, return false
    
    let toSquares = getTos(match);
    let legs = getLegsWithCaptures(match, fromSquare, toSquares, touchedSquare);

    if (legs.length === 0) {
      return false; // no legs, no moves
    } else if (legs.length === 1) {
      let onlyLeg = legs[0];
      if (onlyLeg !== undefined) {
        // if no capture, then move is complete
        // if capture, check if more captures can happen
        return (onlyLeg.capture === undefined || lastLegEnd(match, legs));
      } else {
        return false;
      }
    } else {
      // all legs must have capture and check if more captures can happen
      let lastLeg = legs[legs.length - 1];
      if (lastLeg !== undefined) {
        return (legs.every((leg) => { return leg.capture !== undefined }) && lastLegEnd(match, legs));
      } else {
        return false;
      }
    }
  } else {
    return false;
  }
};

export const moveValid = function(match: Match, touchedSquareId: number): boolean {
  let fromSquare = getFrom(match);
  let toSquares = getTos(match);
  let touchedSquare = getTouchedSquare(match, touchedSquareId);
  if (fromSquare !== undefined && fromSquare.piece !== null && touchedSquare !== undefined) {
    let legs = getLegsWithCaptures(match, fromSquare, toSquares, touchedSquare);
    if (legs.length === 0) {
      return false;
    } else {
      let cloneSquareSet = deepClone(match.gameState.squares);
      let clonePiece = deepClone(fromSquare.piece);
      return legs.every((leg) => {
        if (clonePiece !== null) {
          // actionable checks jump distance for piece and king
          let res = actionable(leg.from, clonePiece, leg.to, cloneSquareSet);
          if (leg.capture !== undefined) {
            movePiece(cloneSquareSet, leg.from.id, leg.to.id, leg.capture.id);
          } else {
            movePiece(cloneSquareSet, leg.from.id, leg.to.id, undefined);
          } 
          return res;
        } else {
          return false;
        }
      });
    }
  } else {
    return false;
  }
};

export const getFrom = function(match: Match): Square | undefined {
  if (match.currentMoveFromId !== null) {
    return findSquareById(match.gameState, match.currentMoveFromId);
  } else {
    return undefined;
  }
};

export const getTos = function(match: Match): Array<Square> {
  return filterSquaresByIds(match.gameState, match.currentMoveToIds);
};

export const lastLegEnd = function(match: Match, legs: Array<Leg>): boolean {
  // from last to, are there possible jumps? 
  // none of those jumps captures a preious capture
  let firstLeg = legs[0];
  let lastLeg = legs[legs.length - 1];
  if (firstLeg !== undefined && lastLeg !== undefined) {
    let lastTo = lastLeg.to; 
    let firstFrom = firstLeg.from;
    if (firstFrom.piece !== null) {
      let alreadyCapturedIds: Array<number> = [];
      legs.forEach((leg) => {
        if (leg.capture !== undefined) {
          alreadyCapturedIds.push(leg.capture.id);
        }
      });
      let jumps = possibleJumps(lastTo, firstFrom.piece, match.gameState.squares);
      let potentialCaptures = [];
      jumps.forEach((jump) => {
        let betweenSquares = occupiedByOpponentOf(between(match.gameState.squares, lastTo, jump), match.gameState.currentPlayerNumber);
        let betweenSquare = betweenSquares[0]
        if (betweenSquare !== undefined && !alreadyCapturedIds.includes(betweenSquare.id)) {
          potentialCaptures.push(betweenSquare);
        } 
      });
      return potentialCaptures.length === 0;
    } else {
      return false;
    }
  } else {
    return false;
  }
};

// [a, b, c] => [a, capture, b], [b, capture, c]
export const getLegsWithCaptures = function(match: Match, fromSquare: Square | undefined, toSquares: Array<Square>, touchedSquare: Square): Array<Leg> {
  if (fromSquare !== undefined) {
    let legs = [fromSquare].concat(toSquares).concat([touchedSquare]);
    return eachCons(legs, 2).map((leg): Leg => {
      let capture = findCapture(match.gameState.squares, leg[0].id, leg[1].id, match.gameState.currentPlayerNumber);
      return {
        from: leg[0],
        capture: capture,
        to: leg[1]
      };
    });
  } else {
    return [];
  }
};

export const getLastLeg = function(legs: Array<Square>): Array<Square> {
  return legs.slice(-2);
};

export const nextTurnMessage = function(match: Match): string {
  let nextPlayer = match.players.find((p: Player) => {
    return p.playerNumber !== match.gameState.currentPlayerNumber;
  });

  if (nextPlayer !== undefined) {
    return `${nextPlayer.name} to move.`;
  } else {
    return '';
  }
};

export const winnerMessage = function(match: Match): string {
  let winningPlayer = match.players.find((p: Player) => {
    return p.playerNumber === winner(match);
  });

  if (winningPlayer !== undefined) {
    return `${winningPlayer.name} wins.`;
  } else {
    return '';
  }
};

