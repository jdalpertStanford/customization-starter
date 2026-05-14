import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { Card } from '../components/Card';

describe('Card', () => {
  it('shows front text by default', () => {
    render(<Card front="hola" back="hello" flipped={false} onFlip={() => {}} />);
    expect(screen.getByText('hola')).toBeInTheDocument();
  });

  it('calls onFlip when clicked', () => {
    const onFlip = vi.fn();
    render(<Card front="hola" back="hello" flipped={false} onFlip={onFlip} />);
    fireEvent.click(screen.getByRole('button', { name: /flip card/i }));
    expect(onFlip).toHaveBeenCalledTimes(1);
  });

  it('applies flipped class when flipped', () => {
    const { container } = render(
      <Card front="hola" back="hello" flipped={true} onFlip={() => {}} />
    );
    expect(container.querySelector('.flashcard.flipped')).toBeTruthy();
  });
});
