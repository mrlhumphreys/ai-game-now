import { describe, it, expect } from 'vitest';
import type Square from '#lib/international_draughts/interfaces/Square';
import selectedGameState from '../fixtures/selectedGameState';
import defaultGameState from '../fixtures/defaultGameState';
import playerOneNoMovesGameState from '../fixtures/playerOneNoMovesGameState';
import playerTwoNoMovesGameState from '../fixtures/playerTwoNoMovesGameState';
import markedGameState from '../fixtures/markedGameState';
import jumpGameState from '../fixtures/jumpGameState';
import longJumpGameState from '../fixtures/longJumpGameState';
import promoteGameState from '../fixtures/promoteGameState';
import playerTwoGameState from '../fixtures/playerTwoGameState';
import doubleJumpLastLegGameState from '../fixtures/doubleJumpLastLegGameState';
import { 
  selectedSquare,
  winner,
  findSquareById,
  filterSquaresByIds,
  findCaptureSquare,
  playersTurn,
  opposingPlayerNumber,
  selectSquare,
  deselectSquares,
  markSquare,
  unmarkSquares,
  move,
  movePieces,
  passTurn
} from '#lib/international_draughts/logic/gameState';

describe('selectedSquare', () => {
  it('returns a square if it is selected', () => {
    let result = selectedSquare(selectedGameState()); 
    let expected = { id: 32, x: 3, y: 6, marked: false, piece: { id: 18, king: false, playerNumber: 1, selected: true} };
    expect(result).toEqual(expected);
  });

  it('returns undefined if it is not selected', () => {
    let result = selectedSquare(defaultGameState()); 
    let expected = undefined;
    expect(result).toEqual(expected);
  });
});

describe('winner', () => {
  it('returns player 1 if player 2 has no moves', () => {
    let result = winner(playerTwoNoMovesGameState());
    expect(result).toEqual(1);
  });

  it('returns player 2 if player 1 has no moves', () => {
    let gameState = playerOneNoMovesGameState();
    let result = winner(gameState);
    expect(result).toEqual(2);
  });

  it('returns null if players still have moves', () => {
    let result = winner(defaultGameState());
    expect(result).toBe(null);
  });
});

describe('findSquareById', () => {
  it('must return square if id matches', () => {
    let result = findSquareById(defaultGameState(), 1);
    if (result !== undefined) {
      expect(result.id).toEqual(1);
    } else {
      expect(result).not.toBe(undefined);
    }
  });

  it('must return undefined if id does not match', () => {
    let result = findSquareById(defaultGameState(), -1);
    expect(result).toBe(undefined);
  });
});

describe('filterSquareByIds', () => {
  it('must return square if id matches', () => {
    let result = filterSquaresByIds(defaultGameState(), [50, 49]);
    let expected = [
      { id: 50, x: 8, y: 9, marked: false, piece: { id: 0, king: false, playerNumber: 1, selected: false} },
      { id: 49, x: 6, y: 9, marked: false, piece: { id: 1, king: false, playerNumber: 1, selected: false} }
    ];
    expect(result).toEqual(expected);
  });

  it('must return empty if id does not match', () => {
    let result = filterSquaresByIds(defaultGameState(), [-1, -2]);
    expect(result).toEqual([]);
  });
});

describe('findCaptureSquare', () => {
  it('returns square occupied by opponent between from and to', () => {
    let result = findCaptureSquare(jumpGameState(), 28, 17);
    let expected = { id: 22, x: 3, y: 4, marked: false, piece: { id: 23, king: false, playerNumber: 2, selected: false} };
    expect(result).toEqual(expected);
  });

  it('returns undefined if multiple occupied by opponent between from and to', () => {
    let result = findCaptureSquare(longJumpGameState(), 31, 18);
    expect(result).toBe(undefined);
  });

  it('returns undefined if no squares between from and to', () => {
    let result = findCaptureSquare(longJumpGameState(), 35, 24);
    let expected = undefined;
    expect(result).toEqual(expected);
  });
});

describe('playersTurn', () => {
  it('returns true if it is the players turn', () => {
    let result = playersTurn(defaultGameState(), 1);
    expect(result).toBe(true);
  });

  it('returns false if it is not the players turn', () => {
    let result = playersTurn(defaultGameState(), 2);
    expect(result).toBe(false);
  });
});

describe('opposingPlayerNumber', () => {
  it('returns 1 when playerNumber is 2', () => {
    let result = opposingPlayerNumber(playerTwoGameState());
    expect(result).toEqual(1);
  });

  it('returns 2 when playerNumber is 1', () => {
    let result = opposingPlayerNumber(defaultGameState());
    expect(result).toEqual(2);
  });
});

describe('selectSquare', () => {
  it('must select the square if id matches', () => {
    let gameState = defaultGameState();
    let result = selectSquare(gameState, 1);
    expect(result).toBe(true);
    let square = gameState.squares.find(function(s: Square) { return s.id === 1; });
    if (square !== undefined && square.piece !== null) {
      expect(square.piece.selected).toBe(true);
    } else {
      expect(square).not.toBe(undefined);
    }
  });

  it('must not select the any square if id does not match', () => {
    let gameState = defaultGameState();
    let result = selectSquare(gameState, -1);
    expect(result).toBe(false);
    gameState.squares.forEach(function(s: Square) { 
      expect(s.piece !== null && s.piece.selected).toBe(false);
    });
  });
});

describe('deselectSquares', () => {
  it('must deselect squares', () => {
    let gameState = selectedGameState();
    let result = deselectSquares(gameState);
    expect(result).toBe(true);
    gameState.squares.forEach(function(s: Square) {
      expect(s.piece !== null && s.piece.selected).toBe(false);
    });
  });
});

describe('markSquare', () => {
  it('must mark the square if the id matches', () => {
    let gameState = defaultGameState();
    let result = markSquare(gameState, 38);
    expect(result).toBe(true);
    let square = gameState.squares.find(function(s: Square) {
      return s.id === 38;
    });
    if (square !== undefined) {
      expect(square.marked).toBe(true);
    } else {
      expect(square).not.toBe(undefined);
    }
  });

  it('must not mark any square if the id does not match', () => {
    let gameState = defaultGameState();
    let result = markSquare(gameState, -13);
    expect(result).toBe(false);
    gameState.squares.forEach(function(s: Square) {
      expect(s.marked).toBe(false);
    });
  });
});

describe('unmarkSquare', () => {
  it('unmarks marked squares', () => {
    let gameState = markedGameState();
    let result = unmarkSquares(gameState);
    expect(result).toBe(true);
    gameState.squares.forEach(function(s: Square) {
      expect(s.marked).toBe(false);
    });
  });
});

describe('move', () => {
  it('moves the piece', () => {
    let gameState = selectedGameState();
    let fromId = 32;
    let toIds = [27];
    let captureIds: Array<number> = [];
    let result = move(gameState, fromId, toIds, captureIds);
    expect(result).toBe(true);

    let from = gameState.squares.find(function(s: Square) {
      return s.id === fromId;
    });
    if (from !== undefined) {
      expect(from.piece).toBe(null);
    } else {
      expect(from).not.toBe(undefined);
    }

    let to = gameState.squares.find(function(s: Square) {
      return s.id === toIds.slice(-1)[0];
    });
    if (to !== undefined && to.piece !== null) {
      expect(to.piece.id).toEqual(18);
    } else {
      expect(to).not.toBe(undefined);
    }
  });

  it('deselects squares', () => {
    let gameState = selectedGameState();
    let fromId = 32;
    let toIds = [27];
    let captureIds: Array<number> = [];
    move(gameState, fromId, toIds, captureIds);

    gameState.squares.forEach(function(s: Square) {
      if (s.piece !== null) {
        expect(s.piece.selected).toBe(false);
      };
    });
  });

  it('passes the turn', () => {
    let gameState = selectedGameState();
    let fromId = 32;
    let toIds = [27];
    let captureIds: Array<number> = [];
    move(gameState, fromId, toIds, captureIds);

    expect(gameState.currentPlayerNumber).toEqual(2);
  });

  it('unmarks squares', () => {
    let gameState = doubleJumpLastLegGameState();
    let fromId = 38;
    let toIds = [29, 18];
    let captureIds: Array<number> = [33, 23];
    let result = move(gameState, fromId, toIds, captureIds);
    expect(result).toBe(true);
    gameState.squares.forEach(function(s: Square) {
      expect(s.marked).toBe(false);
    });
  });
});

describe('movePieces', () => {
  it('moves a piece', () => {
    let gameState = defaultGameState();
    let fromId = 33;
    let toIds = [28];
    let captureIds: Array<number> = [];
    let result = movePieces(gameState, fromId, toIds, captureIds); 
    expect(result).toBe(true);

    let from = gameState.squares.find(function(s: Square) {
      return s.id === fromId;
    });
    if (from !== undefined) {
      expect(from.piece).toBe(null);
    } else {
      expect(from).not.toBe(undefined);
    }

    let to = gameState.squares.find(function(s: Square) {
      return s.id === toIds.slice(-1)[0];
    });
    if (to !== undefined && to.piece !== null) {
      expect(to.piece.id).toEqual(17);
    } else {
      expect(to).not.toBe(undefined);
    }
  });

  it('captures a piece', () => {
    let gameState = jumpGameState();
    let fromId = 28;
    let toIds = [17];
    let captureIds = [22]; 
    let result = movePieces(gameState, fromId, toIds, captureIds); 
    expect(result).toBe(true);

    let from = gameState.squares.find(function(s: Square) {
      return s.id === fromId;
    });
    if (from !== undefined) {
      expect(from.piece).toBe(null);
    } else {
      expect(from).not.toBe(undefined);
    }

    let to = gameState.squares.find(function(s: Square) {
      return s.id === toIds.slice(-1)[0];
    });
    if (to !== undefined && to.piece !== null) {
      expect(to.piece.id).toEqual(18);
    } else {
      expect(to).not.toBe(undefined);
    }

    let between = gameState.squares.find(function(s: Square) {
      return s.id === captureIds[0];
    });
    if (between !== undefined) {
      expect(between.piece).toBe(null);
    } else {
      expect(between).not.toBe(undefined);
    }
  });

  it('double jumps and captures two pieces', () => {
    let gameState = doubleJumpLastLegGameState();
    let fromId = 38;
    let toIds = [29, 18];
    let captureIds = [33, 23];
    let result = movePieces(gameState, fromId, toIds, captureIds); 
    expect(result).toBe(true);

    let from = gameState.squares.find(function(s: Square) {
      return s.id === fromId;
    });
    if (from !== undefined) {
      expect(from.piece).toBe(null);
    } else {
      expect(from).not.toBe(undefined);
    }

    let to = gameState.squares.find(function(s: Square) {
      return s.id === toIds.slice(-1)[0];
    });
    if (to !== undefined && to.piece !== null) {
      expect(to.piece.id).toEqual(12);
    } else {
      expect(to).not.toBe(undefined);
    }

    let firstBetween = gameState.squares.find(function(s: Square) {
      return s.id === captureIds[0];
    });
    if (firstBetween !== undefined) {
      expect(firstBetween.piece).toBe(null);
    } else {
      expect(firstBetween).not.toBe(undefined);
    }

    let secondBetween = gameState.squares.find(function(s: Square) {
      return s.id === captureIds[1];
    });
    if (secondBetween !== undefined) {
      expect(secondBetween.piece).toBe(null);
    } else {
      expect(secondBetween).not.toBe(undefined);
    }
  });

  it('promotes', () => {
    let gameState = promoteGameState();
    let fromId = 9;
    let toIds = [4];
    let captureIds: Array<number> = [];
    let result = movePieces(gameState, fromId, toIds, captureIds); 
    expect(result).toBe(true);
    
    let from = gameState.squares.find(function(s: Square) {
      return s.id === fromId;
    });
    if (from !== undefined) {
      expect(from.piece).toBe(null);
    } else {
      expect(from).not.toBe(undefined);
    }

    let to = gameState.squares.find(function(s: Square) {
      return s.id === toIds.slice(-1)[0];
    });
    if (to !== undefined && to.piece !== null) {
      expect(to.piece.id).toEqual(17);
      expect(to.piece.king).toBe(true);
    } else {
      expect(to).not.toBe(undefined);
    }
  });
});

describe('passTurn', () => {
  it('should set the player to 2 if currently 1', () => {
    let gameState = defaultGameState();
    passTurn(gameState);
    expect(gameState.currentPlayerNumber).toEqual(2);
  });

  it('should set the player to 1 if currently 2', () => {
    let gameState = playerTwoGameState();
    passTurn(gameState);
    expect(gameState.currentPlayerNumber).toEqual(1);
  });
});
