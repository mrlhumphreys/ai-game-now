import type GameState from '#lib/international_draughts/interfaces/GameState';
import type Square from '#lib/international_draughts/interfaces/Square';

// W:W1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20:B31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50';
// --- B50 --- B49 --- B48 --- B47 --- B46
// B45 --- B44 --- B43 --- B42 --- B41 ---

const idToCoordinate = [
  { x: -1, y: -1 },

  { x: 8, y: 9 },
  { x: 6, y: 9 },
  { x: 4, y: 9 },
  { x: 2, y: 9 },
  { x: 0, y: 9 },

  { x: 9, y: 8 },
  { x: 7, y: 8 },
  { x: 5, y: 8 },
  { x: 3, y: 8 },
  { x: 1, y: 8 },

  { x: 8, y: 7 },
  { x: 6, y: 7 },
  { x: 4, y: 7 },
  { x: 2, y: 7 },
  { x: 0, y: 7 },

  { x: 9, y: 6 },
  { x: 7, y: 6 },
  { x: 5, y: 6 },
  { x: 3, y: 6 },
  { x: 1, y: 6 },

  { x: 8, y: 5 },
  { x: 6, y: 5 },
  { x: 4, y: 5 },
  { x: 2, y: 5 },
  { x: 0, y: 5 },

  { x: 9, y: 4 },
  { x: 7, y: 4 },
  { x: 5, y: 4 },
  { x: 3, y: 4 },
  { x: 1, y: 4 },

  { x: 8, y: 3 },
  { x: 6, y: 3 },
  { x: 4, y: 3 },
  { x: 2, y: 3 },
  { x: 0, y: 3 },

  { x: 9, y: 2 },
  { x: 7, y: 2 },
  { x: 5, y: 2 },
  { x: 3, y: 2 },
  { x: 1, y: 2 },

  { x: 8, y: 1 },
  { x: 6, y: 1 },
  { x: 4, y: 1 },
  { x: 2, y: 1 },
  { x: 0, y: 1 },

  { x: 9, y: 0 },
  { x: 7, y: 0 },
  { x: 5, y: 0 },
  { x: 3, y: 0 },
  { x: 1, y: 0 }
];

const fenToGameState = function(fen: string): GameState | undefined {
  let parts = fen.split(':');
  if (parts === null || parts[1] === undefined || parts[2] === undefined) {
    return undefined;
  }
  let playerNumberPart = parts[0];
  let playerOneParts = parts[1].split(',');
  let playerTwoParts = parts[2].split(',');

  let playerNumber = 1;
  let squares: Array<Square> = [];

  switch (playerNumberPart) {
    case 'W':
      playerNumber = 1;
      break;
    case 'B':
      playerNumber = 2;
      break;
    default:
      return undefined;
  }

  playerOneParts.forEach(function(e: string, i: number) {
    let matches = e.match(/([W|B|K]*)(\d+)/);
    if (matches !== null) {
      let letter = matches[1];
      if (matches !== null && matches[2] !== undefined) {
        let number = parseInt(matches[2]);
        let piece = { id: i, playerNumber: 1, king: (letter === 'K'), selected: false };
        let coordinate = idToCoordinate[number];
        if (coordinate !== undefined) {
          let square = { id: number, x: coordinate.x, y: coordinate.y, marked: false, piece: piece };
          squares.push(square);
        } else {
          return undefined;
        }
      } else {
        return undefined;
      }
    } else {
      return undefined;
    }
  });

  playerTwoParts.forEach(function(e: string, i: number) {
    let matches = e.match(/([W|B|K]*)(\d+)/);
    if (matches !== null) {
      let letter = matches[1];
      if (matches[2] !== undefined) {
        let number = parseInt(matches[2]);
        let piece = { id: (i + 20), playerNumber: 2, king: (letter === 'K'), selected: false };
        let coordinate = idToCoordinate[number];
        if (coordinate !== undefined) {
          let square = { id: number, x: coordinate.x, y: coordinate.y, marked: false, piece: piece };
          squares.push(square);
        } else {
          return undefined;
        }
      } else {
        return undefined;
      }
    } else {
      return undefined;
    }
  });

  let occupiedSquareIds = squares.map(function(s) { return s.id; });

  let counter = 1;

  while (counter <= 50) {
    if (!occupiedSquareIds.includes(counter)) {
      let coordinate = idToCoordinate[counter];
      if (coordinate !== undefined) {
        let square = { id: counter, x: coordinate.x, y: coordinate.y, marked: false, piece: null };
        squares.push(square);
      } else {
        return undefined;
      }
    }
    counter += 1;
  }

  return {
    currentPlayerNumber: playerNumber,
    squares: squares.sort(function(a, b) { return a.id - b.id; })
  };
};

export default fenToGameState

