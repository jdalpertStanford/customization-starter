import { useStudySession } from '../hooks/useStudySession';
import { Card } from './Card';

export function StudySession({ deck, onBack }) {
  const { current, index, total, flipped, done, flip, next, restart } = useStudySession(deck.cards);

  return (
    <section className="study">
      <button className="link" onClick={onBack}>← Back to deck</button>
      <h1>Studying: {deck.name}</h1>

      {done ? (
        <div className="study-done">
          <p>Done! You went through all {total} cards.</p>
          <button className="primary" onClick={restart}>Study again</button>
        </div>
      ) : (
        <>
          <p className="muted">Card {index + 1} of {total}</p>
          <Card
            front={current.front}
            back={current.back}
            flipped={flipped}
            onFlip={flip}
          />
          <div className="study-actions">
            <button onClick={flip}>Flip</button>
            <button className="primary" onClick={next}>Next</button>
          </div>
        </>
      )}
    </section>
  );
}
