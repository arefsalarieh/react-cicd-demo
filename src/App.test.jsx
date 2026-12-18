
import { describe, it, expect } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import App from './App';

describe('App', () => {
  it('should render the application title', () => {
    render(<App />);

    expect(
      screen.getByText('React CI/CD Demo')
    ).toBeInTheDocument();
  });

  it('should increment the counter', () => {
    render(<App />);

    fireEvent.click(
      screen.getByRole('button', { name: 'Increment' })
    );

    expect(screen.getByText('Count: 1')).toBeInTheDocument();
  });
});
