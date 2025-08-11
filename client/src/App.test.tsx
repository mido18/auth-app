import React from 'react';
import { render, screen } from '@testing-library/react';
import App from './App';

// App should render SignIn by default via redirect
it('renders SignIn by default', () => {
  render(<App />);
  expect(screen.getByRole('heading', { name: /welcome back/i })).toBeInTheDocument();
});
