import React from 'react';
import { render, screen } from '@testing-library/react';
import App from './App';

test('renders the React 16 boilerplate heading', () => {
  render(<App />);
  expect(screen.getByRole('heading', { name: 'React 16 Boilerplate' })).toBeInTheDocument();
});
