import { useState } from 'react';

export function NewCardForm({ onSubmit }) {
  const [front, setFront] = useState('');
  const [back, setBack] = useState('');

  const submit = (e) => {
    e.preventDefault();
    const f = front.trim();
    const b = back.trim();
    if (!f || !b) return;
    onSubmit(f, b);
    setFront('');
    setBack('');
  };

  return (
    <form className="new-card-form" onSubmit={submit}>
      <input
        value={front}
        onChange={(e) => setFront(e.target.value)}
        placeholder="Front"
        aria-label="Card front"
      />
      <input
        value={back}
        onChange={(e) => setBack(e.target.value)}
        placeholder="Back"
        aria-label="Card back"
      />
      <button type="submit">Add card</button>
    </form>
  );
}
