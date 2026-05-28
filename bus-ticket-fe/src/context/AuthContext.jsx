import React, { createContext, useState, useEffect, useContext } from 'react';
import authApi from '../api/authApi';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  /**
   * Build a normalized user object that ALWAYS has `roles: string[]`.
   * Backend returns `role: string` (single). We inject `roles: [role]` so all
   * consumers (LoginPage, Dashboard, etc.) can safely call user.roles.map()
   * or user?.roles?.includes() without crashing.
   */
  const buildNormalizedUser = (rawUser) => {
    if (!rawUser) return null;
    // Already has a proper roles array — keep it
    if (Array.isArray(rawUser.roles) && rawUser.roles.length > 0) {
      return rawUser;
    }
    // Backend sends role as single string — promote to array
    const roleStr = typeof rawUser.role === 'string' ? rawUser.role : null;
    return {
      ...rawUser,
      roles: roleStr ? [roleStr] : [],
    };
  };

  useEffect(() => {
    const initAuth = async () => {
      const token = localStorage.getItem('token');
      if (token) {
        try {
          const rawUser = await authApi.getMe();
          // Normalize immediately so roles array is always present
          const normalized = buildNormalizedUser(rawUser);
          localStorage.setItem('user', JSON.stringify(normalized));
          setUser(normalized);
        } catch (error) {
          console.error('Failed to fetch user:', error);
          localStorage.removeItem('token');
          localStorage.removeItem('user');
          sessionStorage.removeItem('user');
        }
      }
      setLoading(false);
    };
    initAuth();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const login = async (email, password) => {
    try {
      const data = await authApi.login(email, password);
      // data is AuthResponse (accessToken, user: UserResponse)
      localStorage.setItem('token', data.accessToken);
      const normalizedUser = buildNormalizedUser(data.user);
      localStorage.setItem('user', JSON.stringify(normalizedUser));
      setUser(normalizedUser);
      return normalizedUser;
    } catch (error) {
      throw error;
    }
  };

  const register = async (userData) => {
    try {
      return await authApi.register(userData);
    } catch (error) {
      throw error;
    }
  };

  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    sessionStorage.removeItem('user');
    setUser(null);
  };

  const normalizeRoles = (userData) => {
    if (!userData) return [];
    // user is already normalized (has roles: string[]) — just map
    if (Array.isArray(userData.roles) && userData.roles.length > 0) {
      return userData.roles.map(role => {
        if (typeof role === 'string') return role;
        if (role.name) return role.name;
        if (role.code) return role.code;
        return String(role);
      });
    }
    // Fallback: single role string field (should not happen after buildNormalizedUser)
    if (typeof userData.role === 'string' && userData.role) {
      return [userData.role];
    }
    return [];
  };


  const roles = normalizeRoles(user);

  const updateUser = (newData) => {
    setUser(prev => {
      if (!prev) return null;
      const updated = { ...prev, ...newData };
      
      // Update in localStorage
      localStorage.setItem('user', JSON.stringify(updated));
      
      // Update in sessionStorage if it is used
      sessionStorage.setItem('user', JSON.stringify(updated));
      
      return updated;
    });
  };

  const value = {
    user,
    loading,
    login,
    logout,
    register,
    updateUser,
    isAuthenticated: !!user,
    roles,
    isAdmin: roles.includes('ADMIN'),
    isStaff: roles.includes('STAFF'),
    isDriver: roles.includes('DRIVER'),
    isCustomer: roles.includes('CUSTOMER'),
    isInternal: roles.some(r => ['ADMIN', 'STAFF', 'DRIVER'].includes(r)),
  };

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
