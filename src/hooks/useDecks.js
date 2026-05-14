import { useCallback, useEffect, useState } from 'react';
import { read, write } from '../lib/storage';
import { DEMO_DECKS } from '../lib/seed';

const KEY = 'decks';

function loadInitial() {
  const stored = read(KEY, null);
  if (stored && Array.isArray(stored) && stored.length > 0) return stored;
  write(KEY, DEMO_DECKS);
  return DEMO_DECKS;
}

function nextId(prefix) {
  return prefix + '-' + Math.random().toString(36).slice(2, 9);
}

export function useDecks() {
  const [decks, setDecks] = useState(loadInitial);

  useEffect(() => {
    write(KEY, decks);
  }, [decks]);

  const addDeck = useCallback((name) => {
    setDecks((prev) => [...prev, { id: nextId('deck'), name, cards: [] }]);
  }, []);

  const removeDeck = useCallback((deckId) => {
    setDecks((prev) => prev.filter((d) => d.id !== deckId));
  }, []);

  const addCard = useCallback((deckId, front, back) => {
    setDecks((prev) => prev.map((d) =>
      d.id === deckId
        ? { ...d, cards: [...d.cards, { id: nextId('c'), front, back }] }
        : d
    ));
  }, []);

  const removeCard = useCallback((deckId, cardId) => {
    setDecks((prev) => prev.map((d) =>
      d.id === deckId
        ? { ...d, cards: d.cards.filter((c) => c.id !== cardId) }
        : d
    ));
  }, []);

  return { decks, addDeck, removeDeck, addCard, removeCard };
}
