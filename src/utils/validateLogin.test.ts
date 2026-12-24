import { describe, expect, it } from 'vitest';
import { validateLogin } from './validateLogin.ts';

describe('validateLogin', () => {
  it('accepts a valid email and password', () => {
    expect(validateLogin({ email: 'demo@library.test', password: 'Library123' })).toEqual({});
  });

  it('rejects a badly formed email and a short password', () => {
    const errors = validateLogin({ email: 'not-an-email', password: 'short' });
    expect(errors.email).toBeDefined();
    expect(errors.password).toBe('Your password must be at least 8 characters.');
  });
});
