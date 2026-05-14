import { useState } from 'react';

export function NewDeckForm({ onSubmit }) {
  const [name, setName] = useState('');

  const submit = (e) => {
    e.preventDefault();
    const trimmed = name.trim();
    if (!trimmed) return;
    onSubmit(trimmed);
    setName('');
  };

  return (
    <form className="new-deck-form" onSubmit={submit}>
      <input
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="New deck name"
        aria-label="New deck name"
      />
      <button type="submit">Add deck</button>
    </form>
  );
}
