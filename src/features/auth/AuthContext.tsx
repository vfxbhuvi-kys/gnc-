import { useState, type ReactNode } from 'react';
import { AuthContext, type User } from './useAuth';

const STORAGE_KEY = 'gnc-user';

function readStoredUser(): User | null {
  const stored = sessionStorage.getItem(STORAGE_KEY);
  return stored ? (JSON.parse(stored) as User) : null;
}

/** Preview sign-in only. Real password checking belongs to the backend. */
export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState(readStoredUser);

  function signIn(newUser: User) {
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(newUser));
    setUser(newUser);
  }

  function signOut() {
    sessionStorage.removeItem(STORAGE_KEY);
    setUser(null);
  }

  return <AuthContext value={{ user, signIn, signOut }}>{children}</AuthContext>;
}
