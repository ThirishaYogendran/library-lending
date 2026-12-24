import { render, screen } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { beforeEach, describe, expect, it } from 'vitest';
import { useAuthStore } from '../store/authStore.ts';
import ProtectedRoute from './ProtectedRoute.tsx';

function renderAt(path: string) {
  render(
    <MemoryRouter initialEntries={[path]}>
      <Routes>
        <Route path="/login" element={<h1>Login page</h1>} />
        <Route element={<ProtectedRoute />}>
          <Route path="/basket" element={<h1>Borrow list</h1>} />
        </Route>
      </Routes>
    </MemoryRouter>,
  );
}

describe('ProtectedRoute', () => {
  beforeEach(() => {
    useAuthStore.setState({ session: null });
  });

  it('sends a logged-out user to the login page', () => {
    renderAt('/basket');
    expect(screen.getByRole('heading', { name: 'Login page' })).toBeInTheDocument();
  });

  it('shows the page to a logged-in user', () => {
    useAuthStore.setState({
      session: {
        user: { id: 1, name: 'Tester', email: 'demo@library.test' },
        token: 'test-token',
        expiresAt: Date.now() + 60_000,
      },
    });
    renderAt('/basket');
    expect(screen.getByRole('heading', { name: 'Borrow list' })).toBeInTheDocument();
  });

  it('treats an expired token as logged out', () => {
    useAuthStore.setState({
      session: {
        user: { id: 1, name: 'Tester', email: 'demo@library.test' },
        token: 'old-token',
        expiresAt: Date.now() - 1,
      },
    });
    renderAt('/basket');
    expect(screen.getByRole('heading', { name: 'Login page' })).toBeInTheDocument();
  });
});
