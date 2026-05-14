export function Card({ front, back, flipped, onFlip }) {
  return (
    <button
      className={`flashcard ${flipped ? 'flipped' : ''}`}
      onClick={onFlip}
      aria-label="Flip card"
    >
      <span className="flashcard-face flashcard-front">{front}</span>
      <span className="flashcard-face flashcard-back">{back}</span>
    </button>
  );
}
