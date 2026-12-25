import { describe, it, expect } from 'vitest';

import type Square from '#lib/international_draughts/interfaces/Square';

import { 
  occupied, 
  unoccupied, 
  occupiedByPlayer,
  occupiedByOpponentOf,
  point,
  player,
  selectable,
  actionable,
  possibleJumpsMostCaptures,
  possibleJumps,
  jumpDepth,
  possibleMoves,
  lastRankForPlayer,
  select,
  deselect,
  mark,
  unmark,
  promote
} from '#lib/international_draughts/logic/square';

describe('occupied', () => {
  describe('with piece', () => {
    it('returns true', () => {
      let piece = { id: 1, playerNumber: 1, king: false, selected: false };
      let square = { id: 50, x: 1, y: 1, marked: false, piece: piece };
      expect(occupied(square)).toBe(true); 
    });
  });
  
  describe('without piece', () => {
    it('returns false', () => {
      let piece = null;
      let square = { id: 50, x: 1, y: 1, marked: false, piece: piece };
      expect(occupied(square)).toBe(false); 
    });
  });
});

describe('unoccupied', () => {
  describe('with piece', () => {
    it('returns false', () => {
      let piece = { id: 1, playerNumber: 1, king: false, selected: false };
      let square = { id: 50, x: 1, y: 1, marked: false, piece: piece };
      expect(unoccupied(square)).toBe(false); 
    });
  });
  
  describe('without piece', () => {
    it('returns true', () => {
      let piece = null;
      let square = { id: 50, x: 1, y: 1, marked: false, piece: piece };
      expect(unoccupied(square)).toBe(true); 
    });
  });
});

describe('occupiedByPlayer', () => {
  describe('with piece owned by player', () => {
    it('returns true', () => {
      let piece = { id: 1, playerNumber: 1, king: false, selected: false };
      let square = { id: 50, x: 1, y: 1, marked: false, piece: piece };
      expect(occupiedByPlayer(square, 1)).toBe(true); 
    });
  });

  describe('with piece not owned by player', () => {
    it('returns false', () => {
      let piece = { id: 1, playerNumber: 2, king: false, selected: false };
      let square = { id: 50, x: 1, y: 1, marked: false, piece: piece };
      expect(occupiedByPlayer(square, 1)).toBe(false); 
    });
  });
  
  describe('without piece', () => {
    it('returns false', () => {
      let piece = null;
      let square = { id: 50, x: 1, y: 1, marked: false, piece: piece };
      expect(occupiedByPlayer(square, 1)).toBe(false); 
    });
  });
});

describe('occupiedByOpponentOf', () => {
  describe('with piece owned by player', () => {
    it('returns false', () => {
      let piece = { id: 1, playerNumber: 1, king: false, selected: false };
      let square = { id: 50, x: 1, y: 1, marked: false, piece: piece };
      expect(occupiedByOpponentOf(square, 1)).toBe(false); 
    });
  });

  describe('with piece not owned by player', () => {
    it('returns true', () => {
      let piece = { id: 1, playerNumber: 2, king: false, selected: false };
      let square = { id: 50, x: 1, y: 1, marked: false, piece: piece };
      expect(occupiedByOpponentOf(square, 1)).toBe(true); 
    });
  });
  
  describe('without piece', () => {
    it('returns false', () => {
      let piece = null;
      let square = { id: 50, x: 1, y: 1, marked: false, piece: piece };
      expect(occupiedByOpponentOf(square, 1)).toBe(false); 
    });
  });
});

describe('point', () => {
  it('returns a point with the same co-ordinate', () => {
    let square = { id: 50, x: 1, y: 2, marked: false, piece: null };
    expect(point(square)).toEqual({x: 1, y: 2});
  });
});

describe('player', () => {
  describe('with piece', () => {
    it('returns player number', () => {
      let piece = { id: 1, playerNumber: 1, king: false, selected: false };
      let square = { id: 50, x: 1, y: 1, marked: false, piece: piece };
      expect(player(square)).toEqual(1); 
    });
  });

  describe('without piece', () => {
    it('returns false', () => {
      let piece = null;
      let square = { id: 50, x: 1, y: 1, marked: false, piece: piece };
      expect(player(square)).toEqual(null); 
    });
  });
});

describe('selectable', () => {
  it('must return false if there are other pieces that can jump', () => {
    let piece = { id: 1, playerNumber: 1, king: false, selected: false };
    let origin = { id: 50, x: 4, y: 8, marked: false, piece: piece };
    let destination = { id: 49, x: 3, y: 7, marked: false, piece: null };

    let otherPiece = { id: 2, playerNumber: 1, king: false, selected: false };
    let otherOrigin = { id: 48, x: 1, y: 6, marked: false, piece: otherPiece };
    let otherOpponentPiece = { id: 4, playerNumber: 2, king: false, selected: false };
    let otherBetween = { id: 47, x: 2, y: 5, marked: false, piece: otherOpponentPiece };
    let otherDestination = { id: 46, x: 3, y: 4, marked: false, piece: null };

    let squares = [
      origin,
      destination,
      otherOrigin,
      otherBetween,
      otherDestination
    ];
    expect(selectable(origin, squares)).toBe(false);
  });

  it('must return true if there are no jumps, but some moves', () => {
    let piece = { id: 1, playerNumber: 1, king: false, selected: false };
    let origin = { id: 50, x: 4, y: 8, marked: false, piece: piece };
    let destination = { id: 48, x: 3, y: 7, marked: false, piece: null };
    let squares = [
      origin,
      destination
    ];
    expect(selectable(origin, squares)).toBe(true);
  });

  it('must be false if there is no piece', () => {
    let origin = { id: 50, x: 4, y: 8, marked: false, piece: null };
    let destination = { id: 48, x: 3, y: 7, marked: false, piece: null };
    let squares = [
      origin,
      destination
    ];
    expect(selectable(origin, squares)).toBe(false);
  });

  it('must be false if it is blocked', () => {
    let origin = { id: 50, x: 4, y: 8, marked: false, piece: { id: 1, playerNumber: 1, king: false, selected: false } };
    let blocked = { id: 48, x: 3, y: 7, marked: false, piece: { id: 2, playerNumber: 1, king: false, selected: false } };
    let farBlocked = { id: 46, x: 2, y: 6, marked: false, piece: { id: 3, playerNumber: 1, king: false, selected: false } };
    let squares = [
      origin,
      blocked,
      farBlocked
    ];
    expect(selectable(origin, squares)).toBe(false);
  });
});

describe('actionable', () => {
  it('must return true with jumps', () => {
    let piece = { id: 1, playerNumber: 1, king: false, selected: false };
    let origin = { id: 50, x: 4, y: 8, marked: false, piece: piece };
    let opponentPiece = { id: 2, playerNumber: 2, king: false, selected: false };
    let opponentSquare = { id: 49, x: 3, y: 7, marked: false, piece: opponentPiece };
    let destination = { id: 48, x: 2, y: 6, marked: false, piece: null };
    let squares = [
      origin,
      opponentSquare,
      destination
    ];
    expect(actionable(origin, piece, destination, squares)).toBe(true);
  });

  it('must return true with no jumps and some moves', () => {
    let piece = { id: 1, playerNumber: 1, king: false, selected: false };
    let origin = { id: 50, x: 4, y: 8, marked: false, piece: piece };
    let destination = { id: 48, x: 3, y: 7, marked: false, piece: null };
    let squares = [
      origin,
      destination
    ];
    expect(actionable(origin, piece, destination, squares)).toBe(true);
  });

  it('must return false with no jumps or moves', () => {
    let piece = { id: 1, playerNumber: 1, king: false, selected: false };
    let origin = { id: 50, x: 4, y: 8, marked: false, piece: piece };
    let opposingPiece = { id: 1, playerNumber: 2, king: false, selected: false };
    let destination = { id: 48, x: 3, y: 7, marked: false, piece: opposingPiece };
    let squares = [
      origin,
      destination
    ];
    expect(actionable(origin, piece, destination, squares)).toBe(false);
  });
});

describe('possibleJumpsMostCaptures', () => {
  it('must return squares that lead to the maximum amount of captures', () => {
    let piece = { id: 1, playerNumber: 1, king: false, selected: false };
    let origin = { id: 28, x: 4, y: 5, marked: false, piece: piece };

    let shortPathOpposingPiece = { id: 2, playerNumber: 2, king: false, selected: false };
    let shortPathOpposingPieceSquare = { id: 22, x: 3, y: 4, marked: false, piece: shortPathOpposingPiece };
    let shortPathDestinationSquare = { id: 17, x: 2, y: 3, marked: false, piece: null };

    let longPathOpposingPieceA = { id: 3, playerNumber: 2, king: false, selected: false };
    let longPathOpposingPieceSquareA = { id: 23, x: 5, y: 4, marked: false, piece: longPathOpposingPieceA };
    let longPathDestinationSquareA = { id: 19, x: 6, y: 3, marked: false, piece: null };

    let longPathOpposingPieceB = { id: 4, playerNumber: 2, king: false, selected: false };
    let longPathOpposingPieceSquareB = { id: 14, x: 7, y: 2, marked: false, piece: longPathOpposingPieceB };
    let longPathDestinationSquareB = { id: 10, x: 8, y: 1, marked: false, piece: null };

    let squares = [
      origin,
      shortPathOpposingPieceSquare,
      shortPathDestinationSquare, 
      longPathOpposingPieceSquareA,
      longPathDestinationSquareA,
      longPathOpposingPieceSquareB,
      longPathDestinationSquareB
    ];

    let expected = [
      longPathDestinationSquareA
    ];

    let result = possibleJumpsMostCaptures(origin, piece, squares); 
    expect(result).toEqual(expected);
  });
});

describe('possibleJumps', () => {
  it('must return squares that can be jumped to', () => {
    let piece = { id: 1, playerNumber: 1, king: false, selected: false };
    let origin = { id: 50, x: 4, y: 8, marked: false, piece: piece };
    let opponentPiece = { id: 2, playerNumber: 2, king: false, selected: false };
    let opponentSquare = { id: 49, x: 3, y: 7, marked: false, piece: opponentPiece };
    let destination = { id: 48, x: 2, y: 6, marked: false, piece: null };
    let squares = [
      origin,
      opponentSquare,
      destination
    ];
    let expected = [
      destination
    ];
    let result = possibleJumps(origin, piece, squares); 
    expect(result).toEqual(expected);
  });

  it('must return squares that a king can fly to', () => {
    let piece = { id: 1, playerNumber: 1, king: true, selected: false };
    let origin = { id: 28, x: 4, y: 5, marked: false, piece: piece };

    let opposingPiece = { id: 2, playerNumber: 2, king: false, selected: false };
    let gapSquare = { id: 23, x: 5, y: 4, marked: false, piece: null };
    let occupiedSquare = { id: 19, x: 6, y: 3, marked: false, piece: opposingPiece };
    let destinationSquareA = { id: 14, x: 7, y: 2, marked: false, piece: null };
    let destinationSquareB = { id: 10, x: 8, y: 1, marked: false, piece: null };
    let destinationSquareC = { id: 5, x: 9, y: 0, marked: false, piece: null };

    let squares = [
      origin,
      gapSquare, 
      occupiedSquare, 
      destinationSquareA,
      destinationSquareB,
      destinationSquareC
    ];

    let expected = [
      destinationSquareA,
      destinationSquareB,
      destinationSquareC
    ];

    let result = possibleJumps(origin, piece, squares); 
    expect(result).toEqual(expected);
  });

  it('must allow pieces to capture backwards', () => {
    let piece = { id: 1, playerNumber: 1, king: false, selected: false };
    let origin = { id: 28, x: 4, y: 5, marked: false, piece: piece };

    let opposingPiece = { id: 2, playerNumber: 2, king: false, selected: false };
    let opposingSquare = { id: 32, x: 3, y: 6, marked: false, piece: opposingPiece };
    let destinationSquare = { id: 37, x: 2, y: 7, marked: false, piece: null };

    let squares = [
      origin,
      opposingSquare,
      destinationSquare 
    ];

    let expected = [
      destinationSquare
    ];

    let result = possibleJumps(origin, piece, squares); 
    expect(result).toEqual(expected);
  });

  it('must exclude jumps that jump over multiple pieces', () => {
    let piece = { id: 1, playerNumber: 1, king: true, selected: false };
    let origin = { id: 28, x: 4, y: 5, marked: false, piece: piece };

    let opposingPieceA = { id: 2, playerNumber: 2, king: false, selected: false };
    let opposingSquareA = { id: 23, x: 5, y: 4, marked: false, piece: opposingPieceA };

    let opposingPieceB = { id: 3, playerNumber: 2, king: false, selected: false };
    let opposingSquareB = { id: 19, x: 6, y: 3, marked: false, piece: opposingPieceB };

    let farSquareA = { id: 14, x: 7, y: 2, marked: false, piece: null };

    let squares = [
      origin,
      opposingSquareA,
      opposingSquareB,
      farSquareA
    ];

    let expected: Array<Square> = [];

    let result = possibleJumps(origin, piece, squares); 
    expect(result).toEqual(expected);
  });

  it('must exclude jumps over their own pieces', () => {
    let piece = { id: 1, playerNumber: 1, king: true, selected: false };
    let origin = { id: 28, x: 4, y: 5, marked: false, piece: piece };

    let playerPieceA = { id: 2, playerNumber: 1, king: false, selected: false };
    let playerSquareA = { id: 23, x: 5, y: 4, marked: false, piece: playerPieceA };

    let playerPieceB = { id: 3, playerNumber: 1, king: false, selected: false };
    let playerSquareB = { id: 19, x: 6, y: 3, marked: false, piece: playerPieceB };

    let opposingPiece = { id: 3, playerNumber: 2, king: false, selected: false };
    let opposingSquare = { id: 14, x: 7, y: 2, marked: false, piece: opposingPiece };

    let farSquareA = { id: 10, x: 8, y: 1, marked: false, piece: null };

    let squares = [
      origin,
      playerSquareA,
      playerSquareB,
      opposingSquare,
      farSquareA
    ];

    let expected: Array<Square> = [];

    let result = possibleJumps(origin, piece, squares); 
    expect(result).toEqual(expected);
  });
});

describe('jumpDepth', () => {
  it('must return 1 if it jumps over 1 piece.', () => {
    let piece = { id: 1, playerNumber: 1, king: false, selected: false };
    let origin = { id: 28, x: 4, y: 5, marked: false, piece: piece };

    let opposingPiece = { id: 2, playerNumber: 2, king: false, selected: false };
    let opposingSquare = { id: 23, x: 5, y: 4, marked: false, piece: opposingPiece };

    let destinationSquare = { id: 19, x: 6, y: 3, marked: false, piece: null };

    let squares = [
      origin,
      opposingSquare,
      destinationSquare
    ];

    let result = jumpDepth(origin, piece, squares);
    expect(result).toEqual(1);
  });

  it('must return 2 if it jumps over 1 or 2 pieces.', () => {
    let piece = { id: 1, playerNumber: 1, king: false, selected: false };
    let origin = { id: 28, x: 4, y: 5, marked: false, piece: piece };

    let opposingPieceA = { id: 2, playerNumber: 2, king: false, selected: false };
    let opposingSquareA = { id: 23, x: 5, y: 4, marked: false, piece: opposingPieceA };
    let destinationSquareA = { id: 19, x: 6, y: 3, marked: false, piece: null };

    let opposingPieceB = { id: 3, playerNumber: 2, king: false, selected: false };
    let opposingSquareB = { id: 14, x: 7, y: 2, marked: false, piece: opposingPieceB };
    let destinationSquareB = { id: 10, x: 8, y: 1, marked: false, piece: null };

    let opposingPieceC = { id: 4, playerNumber: 2, king: false, selected: false };
    let opposingSquareC = { id: 22, x: 3, y: 4, marked: false, piece: opposingPieceC };
    let destinationSquareC = { id: 17, x: 2, y: 3, marked: false, piece: null };

    let squares = [
      origin,
      opposingSquareA,
      destinationSquareA,
      opposingSquareB,
      destinationSquareB,
      opposingSquareC,
      destinationSquareC
    ];

    let result = jumpDepth(origin, piece, squares);
    expect(result).toEqual(2);
  });
});

describe('possibleMoves', () => {
  describe('when king', () => {
    it('must return unoccupied diagonal squares any distance away', () => {
      let piece = { id: 1, playerNumber: 1, king: true, selected: false };
      let origin = { id: 50, x: 8, y: 9, marked: false, piece: piece };
      let betweenSquareA = { id: 44, x: 7, y: 8, marked: false, piece: null };
      let betweenSquareB = { id: 39, x: 6, y: 7, marked: false, piece: null };
      let destination = { id: 33, x: 5, y: 6, marked: false, piece: null };
      let squares = [
        origin,
        betweenSquareA,
        betweenSquareB,
        destination
      ];
      let expected = [
        betweenSquareA,
        betweenSquareB,
        destination 
      ];
      let result = possibleMoves(origin, piece, squares); 
      expect(result).toEqual(expected);
    });

    it('must not return occupied squares', () => {
      let piece = { id: 1, playerNumber: 1, king: true, selected: false };
      let origin = { id: 50, x: 8, y: 9, marked: false, piece: piece };
      let opponentPiece = { id: 2, playerNumber: 2, king: true, selected: false };
      let betweenSquareA = { id: 44, x: 7, y: 8, marked: false, piece: null };
      let betweenSquareB = { id: 39, x: 6, y: 7, marked: false, piece: null };
      let destination = { id: 33, x: 5, y: 6, marked: false, piece: opponentPiece };
      let squares = [
        origin,
        betweenSquareA,
        betweenSquareB,
        destination
      ];
      let expected = [
        betweenSquareA,
        betweenSquareB
      ];
      let result = possibleMoves(origin, piece, squares); 
      expect(result).toEqual(expected);
    });

    it('must not return destinations that jump over other pieces', () => {
      let piece = { id: 1, playerNumber: 1, king: true, selected: false };
      let origin = { id: 50, x: 8, y: 9, marked: false, piece: piece };
      let opponentPiece = { id: 2, playerNumber: 2, king: true, selected: false };
      let betweenSquareA = { id: 44, x: 7, y: 8, marked: false, piece: null };
      let betweenSquareB = { id: 39, x: 6, y: 7, marked: false, piece: opponentPiece };
      let destination = { id: 33, x: 5, y: 6, marked: false, piece: null };
      let squares = [
        origin,
        betweenSquareA,
        betweenSquareB,
        destination
      ];
      let expected = [
        betweenSquareA
      ];
      let result = possibleMoves(origin, piece, squares); 
      expect(result).toEqual(expected);
    });
  });

  describe('when not king', () => {
    it('must return adjacent forward squares', () => {
      let piece = { id: 1, playerNumber: 1, king: false, selected: false };
      let origin = { id: 44, x: 7, y: 8, marked: false, piece: piece };
      let forwardSquare = { id: 39, x: 6, y: 7, marked: false, piece: null };
      let farForwardSquare = { id: 33, x: 5, y: 6, marked: false, piece: null };
      let backwardSquare = { id: 49, x: 6, y: 9, marked: false, piece: null };
      let squares = [
        origin,
        forwardSquare,
        farForwardSquare,
        backwardSquare
      ];
      let expected = [
        forwardSquare 
      ];
      let result = possibleMoves(origin, piece, squares); 
      expect(result).toEqual(expected);
    });

    it('must not return occupied adjacent forward squares', () => {
      let piece = { id: 1, playerNumber: 1, king: false, selected: false };
      let origin = { id: 44, x: 7, y: 8, marked: false, piece: piece };
      let opponentPiece = { id: 2, playerNumber: 2, king: false, selected: false };
      let forwardSquare = { id: 39, x: 6, y: 7, marked: false, piece: opponentPiece };
      let farForwardSquare = { id: 33, x: 5, y: 6, marked: false, piece: null };
      let backwardSquare = { id: 49, x: 6, y: 9, marked: false, piece: null };
      let squares = [
        origin,
        forwardSquare,
        farForwardSquare,
        backwardSquare
      ];
      let expected: Array<Square> = [ ];
      let result = possibleMoves(origin, piece, squares); 
      expect(result).toEqual(expected);
    });
  });
});

describe('lastRankForPlayer', () => {
  it('must return true if player 1 on rank 0', () => {
    let square = { id: 50, x: 4, y: 0, marked: false, piece: null };
    let playerNumber = 1;
    expect(lastRankForPlayer(square, playerNumber)).toBe(true);
  });

  it('must return false if player 1 and not on rank 0', () => {
    let square = { id: 50, x: 4, y: 1, marked: false, piece: null };
    let playerNumber = 1;
    expect(lastRankForPlayer(square, playerNumber)).toBe(false);
  });

  it('must return true if player 2 on rank 9', () => {
    let square = { id: 50, x: 4, y: 9, marked: false, piece: null };
    let playerNumber = 2;
    expect(lastRankForPlayer(square, playerNumber)).toBe(true);
  });
  
  it('must return false if player 2 and not on rank 9', () => {
    let square = { id: 50, x: 4, y: 6, marked: false, piece: null };
    let playerNumber = 2;
    expect(lastRankForPlayer(square, playerNumber)).toBe(false);
  });
});

describe('select', () => {
  it('must select the piece and return true if there is one', () => {
    let piece = { id: 1, playerNumber: 1, king: false, selected: false };
    let square = { id: 50, x: 1, y: 1, marked: false, piece: piece };
    let result = select(square);
    expect(result).toBe(true);
    expect(square.piece.selected).toBe(true);
  });

  it('must return false if there is no piece', () => {
    let square = { id: 50, x: 1, y: 1, marked: false, piece: null };
    let result = select(square);
    expect(result).toBe(false);
  });
});

describe('deselect', () => {
  it('must select the piece and return true if there is one', () => {
    let piece = { id: 1, playerNumber: 1, king: false, selected: true };
    let square = { id: 50, x: 1, y: 1, marked: false, piece: piece };
    let result = deselect(square);
    expect(result).toBe(true);
    expect(square.piece.selected).toBe(false);
  });

  it('must return false if there is no piece', () => {
    let square = { id: 50, x: 1, y: 1, marked: false, piece: null };
    let result = deselect(square);
    expect(result).toBe(false);
  });
});

describe('mark', () => {
  it('marks the square', () => {
    let square = { id: 50, x: 1, y: 1, piece: null, marked: false };
    let result = mark(square);
    expect(result).toBe(true);
    expect(square.marked).toBe(true);
  });
});

describe('unmark', () => {
  it('unmarks the square', () => {
    let square = { id: 50, x: 1, y: 1, piece: null, marked: true };
    let result = unmark(square);
    expect(result).toBe(true);
    expect(square.marked).toBe(false);
  });
});

describe('promote', () => {
  it('promotes the piece', () => {
    let square = { id: 50, x: 1, y: 1, piece: { id: 1, playerNumber: 1, king: false, selected: false }, marked: true };
    let result = promote(square);
    expect(result).toBe(true);
    expect(square.piece.king).toBe(true);
  });
});
