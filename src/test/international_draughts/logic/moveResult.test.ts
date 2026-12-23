import { describe, it, expect } from 'vitest';

import type Leg from '#lib/international_draughts/interfaces/Leg';
import type Square from '#lib/international_draughts/interfaces/Square';

import defaultMatch from '../fixtures/defaultMatch';
import resignedMatch from '../fixtures/resignedMatch';
import selectedMatch from '../fixtures/selectedMatch';
import winnerMatch from '../fixtures/winnerMatch';
import firstLegIncompleteMatch from '../fixtures/firstLegIncompleteMatch';
import firstLegCompleteMatch from '../fixtures/firstLegCompleteMatch';
import firstLegCompleteFlyingKingMatch from '../fixtures/firstLegCompleteFlyingKingMatch';
import thirdLegCompleteFlyingKingMatch from '../fixtures/thirdLegCompleteFlyingKingMatch';
import thirdLegIncompleteFlyingKingMatch from '../fixtures/thirdLegIncompleteFlyingKingMatch';
import flyingKingMatch from '../fixtures/flyingKingMatch';
import flyingKingCaptureMatch from '../fixtures/flyingKingCaptureMatch';

import { 
  getMoveResult,
  gameOver,
  notPlayersTurn,
  isSquareSelected,
  getTouchedSquare,
  movePossible,
  moveValid,
  notPlayersPiece,
  emptySquare,
  moveComplete,
  getFrom,
  getTos,
  getLegsWithCaptures,
  getLastLeg,
  lastLegEnd,
  nextTurnMessage,
  winnerMessage
} from '#lib/international_draughts/logic/moveResult';
import {
  possibleJumps,
} from '#lib/international_draughts/logic/square';

describe('getMoveResult', () => {
  it('must return game over result if game is over', () => {
    let match = winnerMatch();
    let playerNumber = 1;
    let touchedSquareId = 11;
    let result = getMoveResult(match, playerNumber, touchedSquareId);
    let expected = { name: 'GameOver', message: 'Game is over.' };
    expect(result).toEqual(expected);
  });

  it('must return not players turn result if it is not the players turn', () => {
    let match = defaultMatch();
    let playerNumber = 2;
    let touchedSquareId = 11;
    let result = getMoveResult(match, playerNumber, touchedSquareId);
    let expected = { name: 'NotPlayersTurn', message: 'It is not your turn.' };
    expect(result).toEqual(expected);
  });

  describe('given a selected square', () => {
    describe('and the move is valid', () => {
      it('must return a move complete result if the move is complete', () => {
        let match = selectedMatch();
        let playerNumber = 1;
        let touchedSquareId = 23;
        let result = getMoveResult(match, playerNumber, touchedSquareId);
        let expected = { name: 'MoveComplete', message: 'Computer to move.' };
        expect(result).toEqual(expected);
      });

      it('must return a move incomplete result if the move is incomplete', () => {
        let match = firstLegIncompleteMatch();
        let playerNumber = 1;
        let touchedSquareId = 23;
        let result = getMoveResult(match, playerNumber, touchedSquareId);
        let expected = { name: 'MoveIncomplete', message: 'Piece can still jump.' };
        expect(result).toEqual(expected);
      });
    });

    describe('and the move is invalid', () => {
      it('must return a move invalid result', () => {
        let match = selectedMatch();
        let playerNumber = 1;
        let touchedSquareId = 21;
        let result = getMoveResult(match, playerNumber, touchedSquareId);
        let expected = { name: 'MoveInvalid', message: 'Move is invalid.' };
        expect(result).toEqual(expected);
      });
    });
  });

  describe('given no selected square', () => {
    it('must return an empty square result if the touched square is empty', () => {
      let match = defaultMatch();
      let playerNumber = 1;
      let touchedSquareId = 21;
      let result = getMoveResult(match, playerNumber, touchedSquareId);
      let expected = { name: 'EmptySquare', message: 'That square is empty.' };
      expect(result).toEqual(expected);
    });

    it('must return a not players piece result if the touched square has a piece not owned by the player', () => {
      let match = defaultMatch();
      let playerNumber = 1;
      let touchedSquareId = 34;
      let result = getMoveResult(match, playerNumber, touchedSquareId);
      let expected = { name: 'NotPlayersPiece', message: 'That piece is not yours.' };
      expect(result).toEqual(expected);
    });

    it('must return a move possible result if the piece can move', () => {
      let match = defaultMatch();
      let playerNumber = 1;
      let touchedSquareId = 18;
      let result = getMoveResult(match, playerNumber, touchedSquareId);
      let expected = { name: 'MovePossible', message: '' };
      expect(result).toEqual(expected);
    });

    it('must return a move impossible result if the piece cannot move', () => {
      let match = defaultMatch();
      let playerNumber = 1;
      let touchedSquareId = 13;
      let result = getMoveResult(match, playerNumber, touchedSquareId);
      let expected = { name: 'MoveImpossible', message: 'That piece cannot move.' };
      expect(result).toEqual(expected);
    });
  });
});

describe('gameOver', () => {
  it('must return true if someone has resigned', () => {
    let match = resignedMatch();
    expect(gameOver(match)).toBe(true);
  });

  it('must return true if there is a winner', () => {
    let match = winnerMatch();
    expect(gameOver(match)).toBe(true);
  });

  it('must return false if there is no winner', () => {
    let match = defaultMatch();
    expect(gameOver(match)).toBe(false);
  });
});

describe('notPlayersTurn', () => {
  it('must return true if it is not the players turn', () => {
    let match = defaultMatch();
    expect(notPlayersTurn(match, 2)).toBe(true);
  });

  it('must return false if it is the players turn', () => {
    let match = defaultMatch();
    expect(notPlayersTurn(match, 1)).toBe(false);
  });
});

describe('isSquareSelected', () => {
  it('must return true if square is selected', () => {
    let match = selectedMatch();
    expect(isSquareSelected(match)).toBe(true);
  });

  it('must return false if square is not selected', () => {
    let match = defaultMatch();
    expect(isSquareSelected(match)).toBe(false);
  });
});

describe('getTouchedSquare', () => {
  it('must return the square matching the touchedSquareId', () => {
    let match = defaultMatch();
    let expected = { id: 18, x: 5, y: 6, marked: false, piece: { id: 17, king: false, playerNumber: 1, selected: false} };
    expect(getTouchedSquare(match, 18)).toEqual(expected);
  });
});

describe('movePossible', () => {
  it('must return true if square is selectable', () => {
    let match = defaultMatch();
    expect(movePossible(match, 18)).toBe(true);
  });

  it('must return false if square is not selectable', () => {
    let match = defaultMatch();
    expect(movePossible(match, 13)).toBe(false);
  });
});

describe('notPlayersPiece', () => {
  it('must return true if its not players piece', () => {
    let match = defaultMatch();
    expect(notPlayersPiece(match, 1, 33)).toBe(true); 
  });

  it('must return false if it is the players piece', () => {
    let match = defaultMatch();
    expect(notPlayersPiece(match, 1, 18)).toBe(false); 
  });
});

describe('emptySquare', () => {
  it('must return true if the square is empty', () => {
    let match = defaultMatch();
    expect(emptySquare(match, 21)).toBe(true);
  });

  it('must return false if the square is not empty', () => {
    let match = defaultMatch();
    expect(emptySquare(match, 18)).toBe(false);
  });
});

describe('moveComplete', () => {
  describe('when flying king', () => {
    it('returns true if double jumping and there are no more captures', () => {
      let match = firstLegCompleteFlyingKingMatch();
      let touchedSquareId = 8;
      let result = moveComplete(match, touchedSquareId);
      expect(result).toBe(true);
    });

    it('returns true if triple jumping and there are no more captures', () => {
      let match = thirdLegCompleteFlyingKingMatch();
      let touchedSquareId = 16;
      let result = moveComplete(match, touchedSquareId);
      expect(result).toBe(true);
    });

    it('returns false if triple jumping and there are more captures', () => {
      let match = thirdLegIncompleteFlyingKingMatch();
      let touchedSquareId = 43;

      // let fromSquare = getFrom(match);
      // let touchedSquare = getTouchedSquare(match, touchedSquareId);
      // let toSquares = getTos(match);

      // if (touchedSquare !== undefined) {
      //   let legs = getLegsWithCaptures(match, fromSquare, toSquares, touchedSquare);
      //   let firstLeg = legs[0];
      //   let lastLeg = legs[legs.length - 1];
      //   if (firstLeg !== undefined && lastLeg !== undefined) {
      //     let lastTo = lastLeg.to; 
      //     let firstFrom = firstLeg.from;
      //     if (firstFrom.piece !== null) {
      //       let jumps = possibleJumps(lastTo, firstFrom.piece, match.gameState.squares);
      //       console.log(legs);
      //       console.log(jumps);
      //     }
      //   }
      // }

      let result = moveComplete(match, touchedSquareId);
      expect(result).toBe(false);
    });

    it('returns true if first leg jumps without capture', () => {
      let match = flyingKingMatch();
      let touchedSquareId = 23;
      let result = moveComplete(match, touchedSquareId);
      expect(result).toBe(true);
    });

    it('returns false if second leg jumps without capture', () => {
      let match = firstLegCompleteFlyingKingMatch();
      let touchedSquareId = 15;
      let result = moveComplete(match, touchedSquareId);
      expect(result).toBe(false);
    });

    it('returns true for single jump', () => {
      let match = flyingKingCaptureMatch();
      let touchedSquareId = 28;
      let result = moveComplete(match, touchedSquareId);
      expect(result).toBe(true);
    });
  });
    
  describe('when non king', () => {
    it('returns true if just moving', () => {
      let match = selectedMatch();
      let touchedSquareId = 23;
      let result = moveComplete(match, touchedSquareId);
      expect(result).toBe(true);
    });

    it('returns true if jumping multiple and there are no more captures', () => {
      let match = firstLegCompleteMatch();
      let touchedSquareId = 34;
      let result = moveComplete(match, touchedSquareId);
      expect(result).toBe(true);
    });

    it('returns false if jumping and ther are more captures', () => {
      let match = firstLegIncompleteMatch();
      let touchedSquareId = 23;
      let result = moveComplete(match, touchedSquareId);
      expect(result).toBe(false);
    });
  });
});

describe('moveValid', () => {
  it('must return true if move is valid', () => {
    let match = firstLegCompleteMatch();
    let touchedSquareId = 34;
    let result = moveValid(match, touchedSquareId);
    expect(result).toBe(true);
  });

  it('must return true if move is valid for flying king', () => {
    let match = firstLegCompleteFlyingKingMatch();
    let touchedSquareId = 8;
    let result = moveValid(match, touchedSquareId);
    expect(result).toBe(true);
  });

  it('must return false if move is not valid', () => {
    let match = firstLegCompleteMatch();
    let touchedSquareId = 32;
    let result = moveValid(match, touchedSquareId);
    expect(result).toBe(false);
  });
});

describe('getFrom', () => {
  it('returns the square matching the current move from id', () => {
    let match = firstLegIncompleteMatch();
    let result = getFrom(match);
    if (result !== undefined) {
      expect(result.id).toEqual(14);
    } else {
      expect(result).not.toBe(undefined);
    }
  });
});

describe('getTos', () => {
  it('returns the squares matches the current move tos id', () => {
    // 14 23
    let match = firstLegCompleteMatch();
    let result = getTos(match)[0];
    if (result !== undefined) {
      expect(result.id).toEqual(23);
    } else {
      expect(result).not.toBe(undefined);
    }
  });
});

describe('lastLegEnd', () => {
  it('returns false if it can continue to jump', () => {
    let match = firstLegIncompleteMatch();
    let legs = [ 
      {
        from: { id: 14, x: 2, y: 7, marked: false, piece: { id: 13, king: false, playerNumber: 1, selected: true} },
        capture: { id: 19, x: 3, y: 6, marked: false, piece: { id: 20, king: false, playerNumber: 2, selected: false} },
        to: { id: 23, x: 4, y: 5, marked: false, piece: null },
      }
    ];
    let result = lastLegEnd(match, legs);
    expect(result).toBe(false);
  });

  it('returns true if it can no longer jump', () => {
    let match = firstLegCompleteMatch();
    let legs = [
      {
        from: { id: 14, x: 2, y: 7, marked: false, piece: { id: 13, king: false, playerNumber: 1, selected: true} },
        capture: { id: 19, x: 3, y: 6, marked: false, piece: { id: 20, king: false, playerNumber: 2, selected: false} },
        to: { id: 23, x: 4, y: 5, marked: true, piece: null },
      },
      {
        from: { id: 23, x: 4, y: 5, marked: true, piece: null },
        capture: { id: 29, x: 3, y: 4, marked: false, piece: { id: 21, king: false, playerNumber: 2, selected: false} },
        to: { id: 34, x: 2, y: 3, marked: false, piece: null },
      }
    ];
    let result = lastLegEnd(match, legs);
    expect(result).toBe(true);
  });

  it('returns true if it can no longer jump single with flying kings', () => {
    let match = flyingKingCaptureMatch();
    let legs = [
      {
        from: { id: 11, x: 8, y: 7, marked: false, piece: { id: 11, king: true, playerNumber: 1, selected: true } },
        capture: { id: 22, x: 6, y: 5, marked: false, piece: { id: 21, king: false, playerNumber: 2, selected: false } },
        to: { id: 28, x: 5, y: 4, marked: false, piece: null }
      }
    ];
    let result = lastLegEnd(match, legs);
    expect(result).toBe(true);
  });

  it('returns true if it can no longer jump with flying kings', () => {
    let match = firstLegCompleteFlyingKingMatch();
    let legs = [
      {
        from: { id: 38, x: 5, y: 2, marked: false, piece: { id: 0, king: true, playerNumber: 1, selected: true } },
        capture: { id: 29, x: 3, y: 4, marked: false, piece: { id: 39, king: false, playerNumber: 2, selected: false } },
        to: { id: 24, x: 2, y: 5, marked: true, piece: null }
      },
      {
        from: { id: 24, x: 2, y: 5, marked: true, piece: null },
        capture: { id: 13, x: 4, y: 7, marked: false, piece: { id: 38, king: false, playerNumber: 2, selected: false } },
        to: { id: 8, x: 5, y: 8, marked: false, piece: null }
      }
    ];
    let result = lastLegEnd(match, legs);
    expect(result).toBe(true);
  });
});

describe('getLegswithCaptures', () => {
  describe('when double jump complete', () => {
    it('returns legs with from, capture and to', () => {
      let match = firstLegCompleteFlyingKingMatch();
      let fromSquare = { id: 38, x: 5, y: 2, marked: false, piece: { id: 0, king: true, playerNumber: 1, selected: true } };
      let toSquares = [ { id: 24, x: 2, y: 5, marked: true, piece: null } ];
      let touchedSquare = { id: 8, x: 5, y: 8, marked: false, piece: null };

      let expected = [
        { 
          from: { id: 38, x: 5, y: 2, marked: false, piece: { id: 0, king: true, playerNumber: 1, selected: true } },
          capture: { id: 29, x: 3, y: 4, marked: false, piece: { id: 39, king: false, playerNumber: 2, selected: false } },
          to: { id: 24, x: 2, y: 5, marked: true, piece: null }
        }, { 
          from: { id: 24, x: 2, y: 5, marked: true, piece: null },
          capture: { id: 13, x: 4, y: 7, marked: false, piece: { id: 38, king: false, playerNumber: 2, selected: false } },
          to: { id: 8, x: 5, y: 8, marked: false, piece: null }
        } 
      ];
      let result = getLegsWithCaptures(match, fromSquare, toSquares, touchedSquare);
      expect(result).toEqual(expected);
    });
  });

  describe('when double jump incomplete', () => {
    it('returns the completed legs with from, capture and to', () => {
      let match = firstLegIncompleteMatch();
      let fromSquare = { id: 14, x: 2, y: 7, marked: false, piece: { id: 13, king: false, playerNumber: 1, selected: true } };
      let toSquares: Array<Square> = [];
      let touchedSquare = { id: 23, x: 4, y: 5, marked: false, piece: null };

      let expected = [
        { 
          from: { id: 14, x: 2, y: 7, marked: false, piece: { id: 13, king: false, playerNumber: 1, selected: true } },
          capture: { id: 19, x: 3, y: 6, marked: false, piece: { id: 20, king: false, playerNumber: 2, selected: false } },
          to: { id: 23, x: 4, y: 5, marked: false, piece: null }
        } 
      ];

      let result = getLegsWithCaptures(match, fromSquare, toSquares, touchedSquare);
      expect(result).toEqual(expected);
    });
  });

  describe('when double jump started', () => {
    it('returns no legs', () => {
      let match = defaultMatch();
      let fromSquare = undefined;
      let toSquares: Array<Square> = [];
      let touchedSquare = { id: 19, x: 3, y: 6, marked: false, piece: { id: 18, king: false, playerNumber: 1, selected: false } };

      let expected: Array<Leg> = [ ];

      let result = getLegsWithCaptures(match, fromSquare, toSquares, touchedSquare);
      expect(result).toEqual(expected);
    });
  });

  describe('when single move without capture', () => {
    it('returns a leg without capture', () => {
      let match = selectedMatch();
      let fromSquare = { id: 19, x: 3, y: 6, marked: false, piece: { id: 18, king: false, playerNumber: 1, selected: true } };
      let toSquares: Array<Square> = [];
      let touchedSquare = { id: 23, x: 4, y: 5, marked: false, piece: null };

      let expected = [
        { 
          from: { id: 19, x: 3, y: 6, marked: false, piece: { id: 18, king: false, playerNumber: 1, selected: true } },
          capture: undefined,
          to: { id: 23, x: 4, y: 5, marked: false, piece: null }
        } 
      ];

      let result = getLegsWithCaptures(match, fromSquare, toSquares, touchedSquare);
      expect(result).toEqual(expected);
    });
  });

  describe('when no from selected', () => {
    it('returns empty', () => {
      let match = defaultMatch();
      let fromSquare = undefined;
      let toSquares: Array<Square> = [];
      let touchedSquare = { id: 19, x: 3, y: 6, marked: false, piece: { id: 18, king: false, playerNumber: 1, selected: false} };

      let expected: Array<Leg> = [ ];

      let result = getLegsWithCaptures(match, fromSquare, toSquares, touchedSquare);
      expect(result).toEqual(expected);
    });
  });
});

describe('lastLeg', () => {
  it('must return the last 2 elements of legs', () => {
    let legs = [
      { id: 14, x: 2, y: 7, marked: false, piece: { id: 13, king: false, playerNumber: 1, selected: true } },
      { id: 23, x: 4, y: 5, marked: true, piece: null },
      { id: 33, x: 4, y: 3, marked: false, piece: null }
    ];
    let expected = [
      { id: 23, x: 4, y: 5, marked: true, piece: null },
      { id: 33, x: 4, y: 3, marked: false, piece: null }
    ];
    let result = getLastLeg(legs);
    expect(result).toEqual(expected);
  });
});

describe('nextTurnMessage', () => {
  it('must return a message with the next players name', () => {
    let match = defaultMatch();
    expect(nextTurnMessage(match)).toEqual('Computer to move.');
  });
});

describe('winnerMessage', () => {
  it('must return a message with the next players name', () => {
    let match = winnerMatch();
    expect(winnerMessage(match)).toEqual('Player wins.');
  });
});

