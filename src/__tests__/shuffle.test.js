import { describe, it, expect } from 'vitest';
import { shuffle } from '../lib/shuffle';

describe('shuffle', () => {
  it('preserves length', () => {
    const input = [1, 2, 3, 4, 5];
    expect(shuffle(input)).toHaveLength(5);
  });

  it('preserves membership', () => {
    const input = ['a', 'b', 'c', 'd'];
    expect(shuffle(input).sort()).toEqual(['a', 'b', 'c', 'd']);
  });

  it('does not mutate the original', () => {
    const input = [1, 2, 3];
    const copy = [...input];
    shuffle(input);
    expect(input).toEqual(copy);
  });

  it('handles empty array', () => {
    expect(shuffle([])).toEqual([]);
  });
});
