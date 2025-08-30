'use client';

import type { User } from '@/types';
import type { UserRole } from '@/config/rbac';
import React, { createContext, useState, useEffect, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import Cookies from 'js-cookie'; // Using js-cookie for easier cookie management

const AUTH_COOKIE_KEY = 'accessally_user_role';
const USER_DATA_COOKIE_KEY = 'accessally_user_data';


interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (role: UserRole) => void;
  logout: () => void;
}

export const AuthContext = createContext<AuthContextType | undefined>(undefined);

const MOCK_USERS: Record<UserRole, Omit<User, 'role'>> = {
  admin: { id: 'admin-001', name: 'Admin User' },
  manager: { id: 'manager-002', name: 'Manager User' },
  user: { id: 'user-003', name: 'Regular User' },
  guest: { id: 'guest-000', name: 'Guest' } // Should not be chosen in login
};


export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const router = useRouter();

  const loadUserFromCookies = useCallback(() => {
    setIsLoading(true);
    const role = Cookies.get(AUTH_COOKIE_KEY) as UserRole | undefined;
    const userDataString = Cookies.get(USER_DATA_COOKIE_KEY);

    if (role && MOCK_USERS[role] && userDataString) {
      try {
        const userData = JSON.parse(userDataString);
        setUser({ ...userData, role });
      } catch (error) {
        console.error("Failed to parse user data from cookie", error);
        // Clear corrupted cookies
        Cookies.remove(AUTH_COOKIE_KEY);
        Cookies.remove(USER_DATA_COOKIE_KEY);
        setUser(null);
      }
    } else {
      setUser(null);
    }
    setIsLoading(false);
  }, []);

  useEffect(() => {
    loadUserFromCookies();
  }, [loadUserFromCookies]);


  const login = (role: UserRole) => {
    if (role === 'guest' || !MOCK_USERS[role]) {
      console.error("Invalid role for login:", role);
      return;
    }
    const userData = MOCK_USERS[role];
    const fullUser: User = { ...userData, role };
    setUser(fullUser);
    Cookies.set(AUTH_COOKIE_KEY, role, { expires: 7, path: '/' }); // Expires in 7 days
    Cookies.set(USER_DATA_COOKIE_KEY, JSON.stringify(userData), { expires: 7, path: '/' });
    router.push('/dashboard');
  };

  const logout = () => {
    setUser(null);
    Cookies.remove(AUTH_COOKIE_KEY, { path: '/' });
    Cookies.remove(USER_DATA_COOKIE_KEY, { path: '/' });
    router.push('/login');
  };

  return (
    <AuthContext.Provider value={{ user, isAuthenticated: !!user, isLoading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
