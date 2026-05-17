import React, { createContext, useState, useEffect, useContext } from 'react';
import { getDb, initDatabase } from '../database/Database';
import { Teacher } from '../models';

interface AuthContextType {
  user: Teacher | null;
  isLoading: boolean;
  login: (email: string, passwordHash: string) => Promise<boolean>;
  register: (teacher: Teacher) => Promise<boolean>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<Teacher | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const bootstrapAsync = async () => {
      try {
        await initDatabase();
        // Automatically set a mock user to bypass the login screen
        setUser({
          id: 1,
          fullName: 'Demo Teacher',
          email: 'demo@school.com',
          phone: '1234567890',
          schoolName: 'Demo High School',
          schoolAddress: '123 Main St',
          passwordHash: 'dummy',
          createdAt: Date.now()
        });
      } catch (e) {
        console.error('Failed to initialize database', e);
      } finally {
        setIsLoading(false);
      }
    };

    bootstrapAsync();
  }, []);

  const login = async (email: string, passwordHash: string) => {
    const db = await getDb();
    const result = await db.getFirstAsync<Teacher>(
      'SELECT * FROM teachers WHERE email = ? AND passwordHash = ?',
      [email, passwordHash]
    );

    if (result) {
      setUser(result);
      return true;
    }
    return false;
  };

  const register = async (teacher: Teacher) => {
    const db = await getDb();
    try {
      await db.runAsync(
        'INSERT INTO teachers (fullName, email, phone, schoolName, schoolAddress, passwordHash, createdAt) VALUES (?, ?, ?, ?, ?, ?, ?)',
        [teacher.fullName, teacher.email, teacher.phone, teacher.schoolName, teacher.schoolAddress, teacher.passwordHash, Date.now()]
      );
      return true;
    } catch (e) {
      console.error('Registration failed', e);
      return false;
    }
  };

  const logout = () => {
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, isLoading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
