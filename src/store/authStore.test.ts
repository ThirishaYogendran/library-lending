import { beforeEach, describe, expect, it, vi } from 'vitest';
import { DEMO_EMAIL, DEMO_PASSWORD } from '../services/authService.ts';
import { isSessionValid, useAuthStore } from './authStore.ts';

// Remove the pretend network delay so the tests run quickly.
vi.mock('../services/config.ts', () => ({ BOOKS_URL: '', FAKE_DELAY_MS: 0 }));

describe('authStore', () => {
  beforeEach(() => {
    useAuthStore.setState({ session: null });
  });

  it('logs in with the demo account and saves a session with a token', async () => {
    await useAuthStore.getState().login(DEMO_EMAIL, DEMO_PASSWORD);

    const { session } = useAuthStore.getState();
    expect(session?.user.name).toBe('Demo Librarian');
    expect(session?.token.split('.')).toHaveLength(3); // header.payload.signature
    expect(isSessionValid(session)).toBe(true);
  });

  it('keeps the session in sessionStorage', async () => {
    await useAuthStore.getState().login(DEMO_EMAIL, DEMO_PASSWORD);
    expect(sessionStorage.getItem('library-auth')).toContain(DEMO_EMAIL);
  });

  it('rejects a wrong password and stays logged out', async () => {
    await expect(useAuthStore.getState().login(DEMO_EMAIL, 'WrongPass1')).rejects.toThrow(
      'The email or password is incorrect.',
    );
    expect(useAuthStore.getState().session).toBeNull();
  });

  it('clears the session on logout', async () => {
    await useAuthStore.getState().login(DEMO_EMAIL, DEMO_PASSWORD);
    useAuthStore.getState().logout();
    expect(useAuthStore.getState().session).toBeNull();
  });

  it('treats a missing or expired session as not valid', () => {
    expect(isSessionValid(null)).toBe(false);
    expect(
      isSessionValid({
        user: { id: 1, name: 'Tester', email: DEMO_EMAIL },
        token: 'old',
        expiresAt: Date.now() - 1000,
      }),
    ).toBe(false);
  });
});
