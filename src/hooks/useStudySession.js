import { useCallback, useMemo, useState } from 'react';
import { shuffle } from '../lib/shuffle';

export function useStudySession(cards) {
  const shuffled = useMemo(() => shuffle(cards), [cards]);
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);

  const current = shuffled[index] || null;
  const done = index >= shuffled.length;

  const flip = useCallback(() => setFlipped((f) => !f), []);

  const next = useCallback(() => {
    setFlipped(false);
    setIndex((i) => i + 1);
  }, []);

  const restart = useCallback(() => {
    setFlipped(false);
    setIndex(0);
  }, []);

  return { current, index, total: shuffled.length, flipped, done, flip, next, restart };
}
