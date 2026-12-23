import type Match from '#lib/international_draughts/interfaces/Match';
import type Player from '#lib/international_draughts/interfaces/Player';

import { 
  deselectSquares,
  findCaptureSquare,
  markSquare,
  move,
  selectSquare,
  winner as gameStateWinner
} from '#lib/international_draughts/logic/gameState';

import { 
  getMoveResult, 
  winnerMessage 
} from '#lib/international_draughts/logic/moveResult';

export const winner = function(match: Match): number | null {
  let playerResigned = match.players.filter(function(p: Player) { return p.resigned; }).length > 0;
  if (playerResigned) {
    return match.players.find(function(p: Player) { return !p.resigned; })?.playerNumber || null;
  } else {
    return gameStateWinner(match.gameState);
  }
};

export const touchSquare = function(match: Match, playerNumber: number, touchedSquareId: number): boolean {
  clearLastAction(match);
  let result = getMoveResult(match, playerNumber, touchedSquareId);

  switch(result.name) {
    case 'MoveInvalid':
      clearMove(match);
      deselectSquares(match.gameState);
      break;
    case 'MoveIncomplete':
      markSquare(match.gameState, touchedSquareId);
      let captureId = findCaptureId(match, touchedSquareId);
      if (captureId !== undefined) {
        addCaptureToCurrentMove(match, captureId);
      } else {
        return false;
      }
      addToToCurrentMove(match, touchedSquareId);
      break;
    case 'MoveComplete':
      let fromId = match.currentMoveFromId;
      if (fromId !== null) {
        let captureId = findCaptureId(match, touchedSquareId);
        let captureIds = [];
        if (captureId !== undefined) {
          captureIds = match.currentMoveCaptureIds.concat([captureId]);
        } else {
          captureIds = match.currentMoveCaptureIds;
        }
        let toIds = match.currentMoveToIds.concat([touchedSquareId]);
        move(match.gameState, fromId, toIds, captureIds);
        addMoveToLastAction(match, fromId, toIds, captureIds);
        clearMove(match);
      } else {
        return false;
      }
      break;
    case 'MovePossible':
      selectSquare(match.gameState, touchedSquareId);
      addFromToCurrentMove(match, touchedSquareId);
      break;
    default:
      clearMove(match);
  }

  if (winner(match)) {
    notify(match, winnerMessage(match));
  } else {
    notify(match, result.message);
  }

  return true;
};

export const addFromToCurrentMove = function(match: Match, squareId: number): boolean {
  match.currentMoveFromId = squareId;
  return true;
};

export const addToToCurrentMove = function(match: Match, squareId: number): boolean {
  match.currentMoveToIds.push(squareId);
  return true;
};

export const addCaptureToCurrentMove = function(match: Match, squareId: number): boolean {
  match.currentMoveCaptureIds.push(squareId);
  return true;
};

// TODO: Consider passing in ToIds as previous lines could modify currentMoveToIds
export const findCaptureId = function(match: Match, touchedSquareId: number): number | undefined {
  let lastToId = match.currentMoveToIds[match.currentMoveToIds.length-1];
  let captureSquare = undefined;

  if (lastToId !== undefined) {
    captureSquare = findCaptureSquare(match.gameState, lastToId, touchedSquareId);
  } else {
    if (match.currentMoveFromId !== null) {
      captureSquare = findCaptureSquare(match.gameState, match.currentMoveFromId, touchedSquareId);
    }
  }

  if (captureSquare !== undefined) {
    return captureSquare.id;
  } else {
    return undefined;
  }
};

export const clearMove = function(match: Match): boolean {
  match.currentMoveFromId = null;
  match.currentMoveToIds = [];
  match.currentMoveCaptureIds = [];
  return true;
};

export const clearLastAction = function(match: Match): boolean {
  match.lastAction = null;
  return true;
};

export const notify = function(match: Match, message: string): boolean {
  match.notification = message;
  return true;
};

export const addMoveToLastAction = function(match: Match, fromId: number | null, toIds: Array<number>, captureIds: Array<number>): boolean {
  match.lastAction = {
    kind: 'move',
    data: {
      fromId: fromId,
      toIds: toIds,
      captureIds: captureIds
    }
  };
  return true;
};

