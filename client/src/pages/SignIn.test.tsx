import React from 'react';
import { render, screen } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import SignIn from './SignIn';

describe('SignIn Page', () => {
  test('renders sign in header', () => {
    render(
      <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
        <SignIn />
      </BrowserRouter>
    );
    expect(screen.getByRole('heading', { name: /welcome back/i })).toBeInTheDocument();
  });

  test('has a signup button', () => {
    render(
      <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
        <SignIn />
      </BrowserRouter>
    );
    expect(screen.getByRole('button', { name: /create an account/i })).toBeInTheDocument();
  });
});