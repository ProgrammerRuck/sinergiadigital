import React, { createContext, useState, useEffect, ReactNode } from 'react';

interface AuthContextType {
  role: 'guest' | 'admin';
  login: (password: string) => boolean;
  logout: () => void;
}

export const AuthContext = createContext<AuthContextType>({
  role: 'guest',
  login: () => false,
  logout: () => {},
});

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [role, setRole] = useState<'guest' | 'admin'>('guest');

  useEffect(() => {
    const storedRole = localStorage.getItem('role');
    if (storedRole === 'admin') {
      setRole('admin');
    }
  }, []);

  const login = (password: string) => {
    if (password === 'admin123') {
      setRole('admin');
      localStorage.setItem('role', 'admin');
      return true;
    }
    return false;
  };

  const logout = () => {
    setRole('guest');
    localStorage.removeItem('role');
  };

  return (
    <AuthContext.Provider value={{ role, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};