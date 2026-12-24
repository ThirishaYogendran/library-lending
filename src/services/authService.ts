import type { AuthSession } from '../types/auth.ts';
import { FAKE_DELAY_MS } from './config.ts';

// A pretend login "server". There is no real backend or database.
// The demo account below is not a real person and the password is not
// a real password: it is printed on the login page so markers can sign in.
// In a real app, passwords are only ever checked on the server.
export const DEMO_EMAIL = 'demo@library.test';
export const DEMO_PASSWORD = 'Library123';

const SESSION_LENGTH_MS = 30 * 60 * 1000; // 30 minutes

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

// Builds a JWT-shaped string (header.payload.signature) so the app can
// show the token concept. It is NOT signed or secure: anyone could make one.
function createFakeToken(email: string, expiresAt: number): string {
  const encode = (value: object) => btoa(JSON.stringify(value));
  const header = encode({ alg: 'none', typ: 'JWT' });
  const payload = encode({ sub: email, exp: Math.floor(expiresAt / 1000) });
  return `${header}.${payload}.demo-signature`;
}

export async function login(email: string, password: string): Promise<AuthSession> {
  await wait(FAKE_DELAY_MS);

  const emailMatches = email.trim().toLowerCase() === DEMO_EMAIL;
  if (!emailMatches || password !== DEMO_PASSWORD) {
    // Same message for both cases, so it does not reveal which part was wrong.
    throw new Error('The email or password is incorrect.');
  }

  const expiresAt = Date.now() + SESSION_LENGTH_MS;
  return {
    user: { id: 1, name: 'Demo Librarian', email: DEMO_EMAIL },
    token: createFakeToken(DEMO_EMAIL, expiresAt),
    expiresAt,
  };
}
