import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import App from '../App';

describe('App', () => {
  it('show title', () => {
    render(<App />);
    expect(screen.getByText(/this is a technical proof/i)).toBeInTheDocument();
  });
  it('number of buttons', () => {
    render(<App />);
    const buttons = screen.getAllByRole('button');
    expect(buttons).toHaveLength(3);
  });
});