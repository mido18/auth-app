import React from 'react';
import { render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter, Routes, Route } from 'react-router-dom';
import ProtectedRoute from '../components/ProtectedRoute';
import Application from './Application';
import API from '../api/axios';

describe('Application Page', () => {
  beforeEach(() => {
    jest.spyOn(API, 'get').mockResolvedValue({ data: { email: 'user@example.com' } } as any);
  });

  afterEach(() => {
    jest.restoreAllMocks();
    localStorage.clear();
  });

  test('redirects if no token', () => {
    localStorage.removeItem('token');
    render(
      <MemoryRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }} initialEntries={['/app']}>
        <Routes>
          <Route
            path="/app"
            element={
              <ProtectedRoute>
                <Application />
              </ProtectedRoute>
            }
          />
          <Route path="/signin" element={<div>Sign In Page</div>} />
        </Routes>
      </MemoryRouter>
    );

    expect(screen.getByText(/sign in page/i)).toBeInTheDocument();
  });

  test('shows welcome message if token exists', async () => {
    localStorage.setItem('token', 'mock-token');
    render(
      <MemoryRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }} initialEntries={['/app']}>
        <Routes>
          <Route
            path="/app"
            element={
              <ProtectedRoute>
                <Application />
              </ProtectedRoute>
            }
          />
        </Routes>
      </MemoryRouter>
    );

    expect(screen.getByText(/welcome to the application/i)).toBeInTheDocument();
    await waitFor(() => expect(API.get).toHaveBeenCalled());
  });
});
