import { render, screen } from '@testing-library/react';
import App from './App';

test('renders the React 18 boilerplate heading', () => {
  render(<App />);
  expect(screen.getByRole('heading', { name: 'React 18 Boilerplate' })).toBeInTheDocument();
});
