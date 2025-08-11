import React from 'react';
import { render, screen } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import userEvent from '@testing-library/user-event';
import SignUp from './SignUp';

describe('SignUp Page', () => {
  test('renders sign up header', () => {
    render(
      <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
        <SignUp />
      </BrowserRouter>
    );

    expect(screen.getByRole('heading', { name: /create your account/i })).toBeInTheDocument();
  });

  test('allows typing in form fields', async () => {
    const user = userEvent.setup();
    render(
      <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
        <SignUp />
      </BrowserRouter>
    );

    const emailInput = screen.getByLabelText(/email/i);
    const nameInput = screen.getByLabelText(/name/i);
    const passwordInput = screen.getByLabelText(/password/i);

    await user.type(emailInput, 'test@example.com');
    await user.type(nameInput, 'Test User');
    await user.type(passwordInput, 'Pass@1234');

    expect(emailInput).toHaveValue('test@example.com');
    expect(nameInput).toHaveValue('Test User');
    expect(passwordInput).toHaveValue('Pass@1234');
  });
});