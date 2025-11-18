'use client';

import React, { createContext, useContext, useState } from 'react';
import { ROLES } from './constants';

export type UserRole = typeof ROLES[keyof typeof ROLES];

export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  avatar?: string;
}

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<void>;
  signup: (email: string, password: string, name: string, role: UserRole) => Promise<void>;
  logout: () => void;
  setUser: React.Dispatch<React.SetStateAction<User | null>>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);

  const login = async (email: string, _password: string) => {
    await new Promise((resolve) => setTimeout(resolve, 500));
    setUser({
      id: '1',
      email,
      name: 'John Doe',
      role: ROLES.COACH,
      avatar: '/abstract-geometric-shapes.png',
    });
  };

  const signup = async (email: string, _password: string, name: string, role: UserRole) => {
    await new Promise((resolve) => setTimeout(resolve, 500));
    setUser({
      id: crypto.randomUUID(), // modern, secure ID
      email,
      name,
      role,
    });
  };

  const logout = () => setUser(null);

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        login,
        signup,
        logout,
        setUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}