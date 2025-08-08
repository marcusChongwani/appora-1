import React, { createContext, useContext, useState, useEffect } from "react";

interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  phone: string;
}

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  showAuthDrawer: boolean;
  setShowAuthDrawer: (show: boolean) => void;
  login: (email: string, password: string) => Promise<boolean>;
  signup: (userData: Omit<User, 'id'> & { password: string }) => Promise<boolean>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [showAuthDrawer, setShowAuthDrawer] = useState(false);

  useEffect(() => {
    // Load user from localStorage on mount
    const storedUser = localStorage.getItem('lovable_user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  const login = async (email: string, password: string): Promise<boolean> => {
    // For demo purposes, check against stored users
    const storedUsers = JSON.parse(localStorage.getItem('lovable_users') || '[]');
    const foundUser = storedUsers.find((u: any) => u.email === email && u.password === password);
    
    if (foundUser) {
      const { password: _, ...userWithoutPassword } = foundUser;
      setUser(userWithoutPassword);
      localStorage.setItem('lovable_user', JSON.stringify(userWithoutPassword));
      setShowAuthDrawer(false);
      return true;
    }
    return false;
  };

  const signup = async (userData: Omit<User, 'id'> & { password: string }): Promise<boolean> => {
    const storedUsers = JSON.parse(localStorage.getItem('lovable_users') || '[]');
    
    // Check if user already exists
    if (storedUsers.find((u: any) => u.email === userData.email)) {
      return false;
    }

    const newUser = {
      ...userData,
      id: `user_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
    };

    // Store user with password
    storedUsers.push(newUser);
    localStorage.setItem('lovable_users', JSON.stringify(storedUsers));

    // Set current user without password
    const { password: _, ...userWithoutPassword } = newUser;
    setUser(userWithoutPassword);
    localStorage.setItem('lovable_user', JSON.stringify(userWithoutPassword));
    setShowAuthDrawer(false);
    return true;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('lovable_user');
  };

  const value = {
    user,
    isAuthenticated: !!user,
    showAuthDrawer,
    setShowAuthDrawer,
    login,
    signup,
    logout
  };

  return (
    <AuthContext.Provider value={value}>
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