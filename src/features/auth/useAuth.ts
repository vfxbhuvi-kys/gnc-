import { createContext, useContext } from 'react';

export type Role = 'parent' | 'student';
export type User = { role: Role; registerNumber: string };

type Auth = {
  user: User | null;
  signIn: (user: User) => void;
  signOut: () => void;
};

export const AuthContext = createContext<Auth | null>(null);

export function useAuth() {
  const auth = useContext(AuthContext);
  if (!auth) throw new Error('useAuth must be used inside AuthProvider');
  return auth;
}
