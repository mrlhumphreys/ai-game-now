import { describe, it, expect } from 'vitest';
import internationalDraughtsMoveParser from '#lib/services/internationalDraughtsMoveParser';

describe('a standard move', () => {
  it('must parse out the details', () => {
    let move = "11-15";
    let result = internationalDraughtsMoveParser(move);
    let expected = {
      kind: 'move',
      legs: [11, 15]
    };
    expect(result).toEqual(expected);
  });
});

describe('a capture move', () => {
  it('must parse out the details', () => {
    let move = "11x15";
    let result = internationalDraughtsMoveParser(move);
    let expected = {
      kind: 'jump',
      legs: [11, 15]
    };
    expect(result).toEqual(expected);
  });
});
