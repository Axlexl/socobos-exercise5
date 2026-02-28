import React, { createContext, ReactNode, useContext, useState } from "react";

interface User {
  email: string;
  password: string;
  profilePhoto?: string;
  firstName?: string;
  lastName?: string;
  homepageRedirect?: string;
}

interface AuthContextValue {
  user: User | null;
  login: (email: string, password: string) => boolean;
  register: (email: string, password: string) => boolean;
  updateProfile: (data: Partial<User>) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return ctx;
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);

  const login = (email: string, password: string) => {
    if (!user) {
      // no account
      return false;
    }
    if (email === user.email && password === user.password) {
      return true;
    }
    return false;
  };

  const register = (email: string, password: string) => {
    if (user) {
      // already registered
      return false;
    }
    setUser({ email, password });
    return true;
  };

  const updateProfile = (data: Partial<User>) => {
    setUser((u) => (u ? { ...u, ...data } : u));
  };

  const logout = () => {
    setUser(null);
  };

  const value: AuthContextValue = {
    user,
    login,
    register,
    updateProfile,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
