import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { NewCardForm } from '../components/NewCardForm';

describe('NewCardForm', () => {
  it('calls onSubmit with trimmed front and back', () => {
    const onSubmit = vi.fn();
    render(<NewCardForm onSubmit={onSubmit} />);
    fireEvent.change(screen.getByLabelText(/card front/i), { target: { value: '  hola  ' } });
    fireEvent.change(screen.getByLabelText(/card back/i), { target: { value: 'hello' } });
    fireEvent.click(screen.getByRole('button', { name: /add card/i }));
    expect(onSubmit).toHaveBeenCalledWith('hola', 'hello');
  });

  it('does not submit when either field is empty', () => {
    const onSubmit = vi.fn();
    render(<NewCardForm onSubmit={onSubmit} />);
    fireEvent.change(screen.getByLabelText(/card front/i), { target: { value: 'hola' } });
    fireEvent.click(screen.getByRole('button', { name: /add card/i }));
    expect(onSubmit).not.toHaveBeenCalled();
  });

  it('clears inputs after a successful submit', () => {
    render(<NewCardForm onSubmit={() => {}} />);
    const front = screen.getByLabelText(/card front/i);
    const back = screen.getByLabelText(/card back/i);
    fireEvent.change(front, { target: { value: 'hola' } });
    fireEvent.change(back, { target: { value: 'hello' } });
    fireEvent.click(screen.getByRole('button', { name: /add card/i }));
    expect(front.value).toBe('');
    expect(back.value).toBe('');
  });
});
