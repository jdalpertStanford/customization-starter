import { useState } from 'react';
import { useDecks } from './hooks/useDecks';
import { DeckList } from './components/DeckList';
import { Deck } from './components/Deck';
import { StudySession } from './components/StudySession';

export default function App() {
  const { decks, addDeck, removeDeck, addCard, removeCard } = useDecks();
  const [view, setView] = useState({ kind: 'list' });

  const openDeck = (deckId) => setView({ kind: 'deck', deckId });
  const startStudy = (deckId) => setView({ kind: 'study', deckId });
  const goHome = () => setView({ kind: 'list' });

  const activeDeck = view.deckId ? decks.find((d) => d.id === view.deckId) : null;

  return (
    <div className="app">
      <header className="header">
        <button className="brand" onClick={goHome}>FlashFocus</button>
      </header>

      <main>
        {view.kind === 'list' && (
          <DeckList
            decks={decks}
            onOpen={openDeck}
            onAddDeck={addDeck}
            onRemoveDeck={removeDeck}
          />
        )}

        {view.kind === 'deck' && activeDeck && (
          <Deck
            deck={activeDeck}
            onAddCard={addCard}
            onRemoveCard={removeCard}
            onStudy={() => startStudy(activeDeck.id)}
            onBack={goHome}
          />
        )}

        {view.kind === 'study' && activeDeck && (
          <StudySession
            deck={activeDeck}
            onBack={() => openDeck(activeDeck.id)}
          />
        )}
      </main>
    </div>
  );
}
