interface Move {
  kind: 'move' | 'jump';
  legs: Array<number>;
}

export type { Move as default };

