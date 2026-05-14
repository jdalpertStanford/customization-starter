import { describe, it, expect, beforeEach } from 'vitest';
import { renderHook, act } from '@testing-library/react';
import { useDecks } from '../hooks/useDecks';

describe('useDecks', () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it('seeds demo decks on first run', () => {
    const { result } = renderHook(() => useDecks());
    expect(result.current.decks.length).toBeGreaterThan(0);
  });

  it('adds a new deck', () => {
    const { result } = renderHook(() => useDecks());
    const before = result.current.decks.length;
    act(() => result.current.addDeck('My Deck'));
    expect(result.current.decks.length).toBe(before + 1);
    expect(result.current.decks.at(-1).name).toBe('My Deck');
  });

  it('adds a card to a deck', () => {
    const { result } = renderHook(() => useDecks());
    const deckId = result.current.decks[0].id;
    const before = result.current.decks[0].cards.length;
    act(() => result.current.addCard(deckId, 'Front', 'Back'));
    const after = result.current.decks.find((d) => d.id === deckId).cards.length;
    expect(after).toBe(before + 1);
  });
});
