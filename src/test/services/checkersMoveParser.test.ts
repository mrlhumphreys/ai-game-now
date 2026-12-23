import { describe, it, expect } from 'vitest';
import checkersMoveParser from '#lib/services/checkersMoveParser';

describe('a standard move', () => {
  it('must parse out the details', () => {
    let move = "11-15";
    let result = checkersMoveParser(move);
    let expected = [11, 15];
    expect(result).toEqual(expected);
  });
});
