// The signed-in user, as the pretend login "server" returns it.
export interface User {
  id: number;
  name: string;
  email: string;
}

// What is kept after logging in: the user, a token and when it runs out.
export interface AuthSession {
  user: User;
  token: string;
  expiresAt: number; // time in milliseconds (Date.now() format)
}
