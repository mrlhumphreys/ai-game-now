import type Match from '#lib/international_draughts/interfaces/Match';
import deepClone from '#lib/utils/deepClone';

let match = {
  id: 0,
  gameState: {
    currentPlayerNumber: 1,
    squares: [
      { id: 1, x: 8, y: 9, marked: false, piece: { id: 0, king: false, playerNumber: 1, selected: false} },
      { id: 2, x: 6, y: 9, marked: false, piece: { id: 1, king: false, playerNumber: 1, selected: false} },
      { id: 3, x: 4, y: 9, marked: false, piece: { id: 2, king: false, playerNumber: 1, selected: false} },
      { id: 4, x: 2, y: 9, marked: false, piece: { id: 3, king: false, playerNumber: 1, selected: false} },
      { id: 5, x: 0, y: 9, marked: false, piece: { id: 4, king: false, playerNumber: 1, selected: false} },
  
      { id: 6, x: 9, y: 8, marked: false, piece: null },
      { id: 7, x: 7, y: 8, marked: false, piece: null },
      { id: 8, x: 5, y: 8, marked: false, piece: { id: 20, king: false, playerNumber: 2, selected: false} },
      { id: 9, x: 3, y: 8, marked: false, piece: null },
      { id: 10, x: 1, y: 8, marked: false, piece: null },

      { id: 11, x: 8, y: 7, marked: false, piece: { id: 10, king: false, playerNumber: 1, selected: false} },
      { id: 12, x: 6, y: 7, marked: false, piece: { id: 11, king: false, playerNumber: 1, selected: false} },
      { id: 13, x: 4, y: 7, marked: false, piece: { id: 12, king: false, playerNumber: 1, selected: false} },
      { id: 14, x: 2, y: 7, marked: false, piece: { id: 13, king: false, playerNumber: 1, selected: false} },
      { id: 15, x: 0, y: 7, marked: false, piece: { id: 14, king: false, playerNumber: 1, selected: false} },

      { id: 16, x: 9, y: 6, marked: false, piece: { id: 15, king: false, playerNumber: 1, selected: false} },
      { id: 17, x: 7, y: 6, marked: false, piece: { id: 16, king: false, playerNumber: 1, selected: false} },
      { id: 18, x: 5, y: 6, marked: false, piece: { id: 17, king: false, playerNumber: 1, selected: false} },
      { id: 19, x: 3, y: 6, marked: false, piece: { id: 18, king: false, playerNumber: 1, selected: false} },
      { id: 20, x: 1, y: 6, marked: false, piece: { id: 19, king: false, playerNumber: 1, selected: false} },

      { id: 21, x: 8, y: 5, marked: false, piece: null },
      { id: 22, x: 6, y: 5, marked: false, piece: null },
      { id: 23, x: 4, y: 5, marked: false, piece: null },
      { id: 24, x: 2, y: 5, marked: false, piece: null },
      { id: 25, x: 0, y: 5, marked: false, piece: null },
  
      { id: 26, x: 9, y: 4, marked: false, piece: null },
      { id: 27, x: 7, y: 4, marked: false, piece: null },
      { id: 28, x: 5, y: 4, marked: false, piece: null },
      { id: 29, x: 3, y: 4, marked: false, piece: null },
      { id: 30, x: 1, y: 4, marked: false, piece: null },

      { id: 31, x: 8, y: 3, marked: false, piece: null },
      { id: 32, x: 6, y: 3, marked: false, piece: null },
      { id: 33, x: 4, y: 3, marked: false, piece: null },
      { id: 34, x: 2, y: 3, marked: false, piece: null },
      { id: 35, x: 0, y: 3, marked: false, piece: null },
  
      { id: 36, x: 9, y: 2, marked: false, piece: null },
      { id: 37, x: 7, y: 2, marked: false, piece: null },
      { id: 38, x: 5, y: 2, marked: false, piece: null },
      { id: 39, x: 3, y: 2, marked: false, piece: null },
      { id: 40, x: 1, y: 2, marked: false, piece: null },

      { id: 41, x: 8, y: 1, marked: false, piece: null },
      { id: 42, x: 6, y: 1, marked: false, piece: null },
      { id: 43, x: 4, y: 1, marked: false, piece: null },
      { id: 44, x: 2, y: 1, marked: false, piece: null },
      { id: 45, x: 0, y: 1, marked: false, piece: null },

      { id: 46, x: 9, y: 0, marked: false, piece: null },
      { id: 47, x: 7, y: 0, marked: false, piece: null },
      { id: 48, x: 5, y: 0, marked: false, piece: null },
      { id: 49, x: 3, y: 0, marked: false, piece: null },
      { id: 50, x: 1, y: 0, marked: false, piece: null }
    ]
  },
  players: [
    { playerNumber: 1, name: 'Player', resigned: false },
    { playerNumber: 2, name: 'Computer', resigned: false }
  ],
  winner: null,
  currentMoveFromId: null,
  currentMoveCaptureIds: [],
  currentMoveToIds: [],
  lastAction: null,
  notification: 'Player to move'
};

const generateMatch = function(): Match {
  return deepClone(match);
};

export default generateMatch;
