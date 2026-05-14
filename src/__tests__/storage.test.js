import { describe, it, expect, beforeEach } from 'vitest';
import { read, write, remove } from '../lib/storage';

describe('storage', () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it('returns fallback when key is missing', () => {
    expect(read('missing', 'default')).toBe('default');
  });

  it('round-trips an object', () => {
    write('obj', { a: 1, b: [2, 3] });
    expect(read('obj', null)).toEqual({ a: 1, b: [2, 3] });
  });

  it('removes a stored key', () => {
    write('temp', 'hi');
    remove('temp');
    expect(read('temp', 'fallback')).toBe('fallback');
  });

  it('namespaces keys with flashfocus: prefix', () => {
    write('decks', []);
    expect(window.localStorage.getItem('flashfocus:decks')).toBe('[]');
  });
});
