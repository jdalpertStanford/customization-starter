import { NewDeckForm } from './NewDeckForm';

export function DeckList({ decks, onOpen, onAddDeck, onRemoveDeck }) {
  return (
    <section>
      <h1>Your Decks</h1>
      <ul className="deck-list">
        {decks.map((deck) => (
          <li key={deck.id} className="deck-card">
            <button className="deck-open" onClick={() => onOpen(deck.id)}>
              <strong>{deck.name}</strong>
              <small>{deck.cards.length} card{deck.cards.length === 1 ? '' : 's'}</small>
            </button>
            <button
              className="deck-remove"
              aria-label={`Delete ${deck.name}`}
              onClick={() => onRemoveDeck(deck.id)}
            >
              ×
            </button>
          </li>
        ))}
      </ul>
      <NewDeckForm onSubmit={onAddDeck} />
    </section>
  );
}
