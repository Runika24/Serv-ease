import React, { createContext, useContext, useState, useEffect } from 'react';
import { jwtDecode } from 'jwt-decode';

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    initializeAuth();
  }, []);

  const initializeAuth = () => {
    try {
      const storedUser = localStorage.getItem('user');
      const storedToken = localStorage.getItem('token');
      
      if (storedToken && storedUser && storedUser !== 'undefined') {
        // Check if token is valid and not expired
        const decoded = jwtDecode(storedToken);
        
        if (decoded.exp * 1000 > Date.now()) {
          // Token is valid
          setUser(JSON.parse(storedUser));
          setToken(storedToken);
        } else {
          // Token expired, clear storage
          console.log('Token expired, clearing storage');
          clearAuth();
        }
      }
    } catch (error) {
      console.error('Error initializing auth:', error);
      clearAuth();
    } finally {
      setLoading(false);
    }
  };

  const clearAuth = () => {
    localStorage.removeItem('user');
    localStorage.removeItem('token');
    localStorage.removeItem('userEmail');
    localStorage.removeItem('userRole');
    setUser(null);
    setToken(null);
  };

  const login = (userData, jwt) => {
    try {
      // Validate token before storing
      const decoded = jwtDecode(jwt);
      
      if (decoded.exp * 1000 <= Date.now()) {
        throw new Error('Token is expired');
      }

      localStorage.setItem('user', JSON.stringify(userData));
      localStorage.setItem('token', jwt);
      localStorage.setItem('userEmail', userData.email);
      
      if (userData.role) {
        localStorage.setItem('userRole', userData.role);
      }

      setUser(userData);
      setToken(jwt);
    } catch (error) {
      console.error('Login error:', error);
      throw error;
    }
  };

  const logout = () => {
    clearAuth();
  };

  const isAuthenticated = () => {
    if (!token) return false;
    
    try {
      const decoded = jwtDecode(token);
      return decoded.exp * 1000 > Date.now();
    } catch (error) {
      console.error('Token validation error:', error);
      return false;
    }
  };

  const isAdmin = () => {
    return user?.role === 'admin' || localStorage.getItem('userRole') === 'admin';
  };

  const getUserEmail = () => {
    return user?.email || localStorage.getItem('userEmail');
  };

  const refreshUserData = (userData) => {
    setUser(userData);
    localStorage.setItem('user', JSON.stringify(userData));
  };

  const contextValue = {
    user,
    token,
    loading,
    login,
    logout,
    isAuthenticated,
    isAdmin,
    getUserEmail,
    refreshUserData
  };

  return (
    <AuthContext.Provider value={contextValue}>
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