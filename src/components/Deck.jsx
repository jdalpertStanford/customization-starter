import { NewCardForm } from './NewCardForm';

export function Deck({ deck, onAddCard, onRemoveCard, onStudy, onBack }) {
  return (
    <section>
      <button className="link" onClick={onBack}>← All decks</button>
      <h1>{deck.name}</h1>
      <div className="deck-actions">
        <button
          className="primary"
          onClick={onStudy}
          disabled={deck.cards.length === 0}
        >
          Study
        </button>
      </div>

      <h2>Cards</h2>
      {deck.cards.length === 0 ? (
        <p className="muted">No cards yet. Add one below.</p>
      ) : (
        <ul className="card-list">
          {deck.cards.map((card) => (
            <li key={card.id} className="card-row">
              <span className="card-front">{card.front}</span>
              <span className="card-arrow">→</span>
              <span className="card-back">{card.back}</span>
              <button
                className="card-remove"
                aria-label={`Delete card ${card.front}`}
                onClick={() => onRemoveCard(deck.id, card.id)}
              >
                ×
              </button>
            </li>
          ))}
        </ul>
      )}

      <NewCardForm onSubmit={(front, back) => onAddCard(deck.id, front, back)} />
    </section>
  );
}
