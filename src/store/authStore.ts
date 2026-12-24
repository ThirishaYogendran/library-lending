import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import { login as loginRequest } from '../services/authService.ts';
import type { AuthSession } from '../types/auth.ts';

// Global state for who is logged in. Many parts of the app need this
// (the menu, protected pages, the details page), so it lives in Zustand
// instead of being passed down as props.

interface AuthState {
  session: AuthSession | null;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      session: null,

      login: async (email, password) => {
        const session = await loginRequest(email, password);
        set({ session });
      },

      logout: () => set({ session: null }),
    }),
    {
      name: 'library-auth',
      // sessionStorage is cleared when the browser tab closes, so the token
      // does not stay on the computer. Like localStorage, JavaScript can
      // still read it, so an XSS attack could steal it (see the README).
      storage: createJSONStorage(() => sessionStorage),
    },
  ),
);

// True when there is a session that has not expired yet.
export function isSessionValid(session: AuthSession | null): boolean {
  return session !== null && session.expiresAt > Date.now();
}

// A small hook pages can use: "is the user logged in right now?"
export function useIsLoggedIn(): boolean {
  const session = useAuthStore((state) => state.session);
  return isSessionValid(session);
}
