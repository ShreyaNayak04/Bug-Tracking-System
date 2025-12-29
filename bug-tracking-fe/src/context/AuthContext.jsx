import { createContext, useContext, useEffect, useState } from 'react';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    const token = localStorage.getItem('token');

    if (storedUser && token) {
      const parsedUser = JSON.parse(storedUser);
      // Ensure userId is always set (use id if userId doesn't exist for backward compatibility)
      if (!parsedUser.userId && parsedUser.id) {
        parsedUser.userId = parsedUser.id;
      }
      if (!parsedUser.id && parsedUser.userId) {
        parsedUser.id = parsedUser.userId;
      }
      setUser(parsedUser);
    }
    setLoading(false);
  }, []);

  const login = (userData, token) => {
    // Ensure both id and userId are set for consistency
    const normalizedUser = {
      ...userData,
      id: userData.id || userData.userId,
      userId: userData.userId || userData.id
    };
    setUser(normalizedUser);
    localStorage.setItem('user', JSON.stringify(normalizedUser));
    localStorage.setItem('token', token);
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('user');
    localStorage.removeItem('token');
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};

