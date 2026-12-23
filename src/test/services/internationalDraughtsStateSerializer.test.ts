import { describe, it, expect } from 'vitest';
import internationalDraughtsStateSerializer from '#lib/services/internationalDraughtsStateSerializer';
import buildMatchAttributes from '#lib/international_draughts/logic/buildMatchAttributes';

describe('state', () => {
  it('must be serialized', () => {
    let match = buildMatchAttributes(1);
    let gameState = match.gameState;
    let result = internationalDraughtsStateSerializer(gameState);
    let expected = 'W:W1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20:B31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50';
    expect(result).toEqual(expected);
  });
});
